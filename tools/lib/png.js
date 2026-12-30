/* Lossless PNG recompression, in plain Node.

   Chromium's screenshot encoder got faster and worse between the September
   and December 2026 builds: the same share card, pixel for pixel, went from
   238 KB to 328 KB, past the size where WhatsApp stops showing a preview.
   Nothing about the picture had changed, so the fix is the encoding: undo the
   row filters, choose the best one for each row again, and deflate at full
   effort. The result is decoded and compared with the original before it is
   returned, so this can only ever save bytes. */
const zlib = require("zlib");

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (b) => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
};
const paeth = (a, b, c) => {
  const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
};
// What each of the five filters predicts from the left, upper and upper-left byte.
const PREDICT = [() => 0, (a) => a, (a, b) => b, (a, b) => (a + b) >> 1, paeth];

function decode(buf) {
  if (!buf.subarray(0, 8).equals(SIG)) throw new Error("not a PNG");
  const idat = [];
  let head = null;
  for (let o = 8; o < buf.length;) {
    const len = buf.readUInt32BE(o), type = buf.toString("latin1", o + 4, o + 8), data = buf.subarray(o + 8, o + 8 + len);
    if (type === "IHDR") head = data; else if (type === "IDAT") idat.push(data);
    o += len + 12;
  }
  const w = head.readUInt32BE(0), h = head.readUInt32BE(4), channels = { 2: 3, 6: 4 }[head[9]];
  if (head[8] !== 8 || !channels || head[12]) throw new Error("only 8-bit RGB or RGBA, not interlaced");
  const row = w * channels, raw = zlib.inflateSync(Buffer.concat(idat)), px = Buffer.alloc(row * h);
  for (let y = 0; y < h; y++) {
    const f = PREDICT[raw[y * (row + 1)]];
    for (let x = 0; x < row; x++) {
      const i = y * row + x, left = x >= channels;
      px[i] = raw[y * (row + 1) + 1 + x] + f(left ? px[i - channels] : 0, y ? px[i - row] : 0, left && y ? px[i - row - channels] : 0);
    }
  }
  return { head, w, h, channels, row, px };
}

function recompress(buf) {
  const { head, h, channels, row, px } = decode(buf);
  const out = Buffer.alloc((row + 1) * h), line = PREDICT.map(() => Buffer.alloc(row));
  for (let y = 0; y < h; y++) {
    let best = 0, least = Infinity;
    PREDICT.forEach((f, k) => {
      let sum = 0;
      for (let x = 0; x < row; x++) {
        const i = y * row + x, left = x >= channels;
        const v = (px[i] - f(left ? px[i - channels] : 0, y ? px[i - row] : 0, left && y ? px[i - row - channels] : 0)) & 255;
        line[k][x] = v; sum += v < 128 ? v : 256 - v;
      }
      if (sum < least) { least = sum; best = k; }
    });
    out[y * (row + 1)] = best;
    line[best].copy(out, y * (row + 1) + 1);
  }
  const png = Buffer.concat([SIG, chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(out, { level: 9, memLevel: 9 })), chunk("IEND", Buffer.alloc(0))]);
  if (!decode(png).px.equals(px)) throw new Error("recompression changed a pixel");
  return png.length < buf.length ? png : buf;
}

module.exports = { decode, recompress };
