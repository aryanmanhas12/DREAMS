/* Dreams Counsellor — the routes that put an Indian medical student abroad,
   funded, before they graduate.

   Two things sit in this file. First, the two summer/semester research
   internships that take undergraduates directly and pay for them. Second, and
   this is the part nobody tells students. The three Indian government schemes
   that will buy your plane ticket to an international conference once you have
   an accepted abstract.

   That second category is the reason a foreign experience is far more
   reachable than it looks. You do not need a scholarship or an admission
   offer. You need an abstract accepted at a conference and an application filed
   sixty days ahead, and the Government of India will reimburse the airfare. The
   binding constraint is almost never money. It is that the application had to
   be in two months before the conference and nobody knew.

   Facts here; grades at the bottom, as everywhere. */

window.DB = window.DB || {};
window.DB.research = window.DB.research || [];
window.DB.funding = window.DB.funding || [];
window.DB.study = window.DB.study || [];

window.DB.research.push(
  {
    id: "oist-internship",
    name: "OIST Research Internship",
    org: "Okinawa Institute of Science and Technology",
    type: "research", country: "Japan", city: "Onna, Okinawa",
    fields: ["neuro", "compbio", "genomics", "biochem"],
    stages: ["clin", "intern"], funding: "full",
    money: "¥2,400 per working day, one round-trip flight and furnished accommodation · ¥5,000 application fee, non-refundable",
    duration: "4–6 months (minimum 120 days)",
    window: "Two cycles a year. The autumn 2027 cycle closes on 15 April 2027 at 23:59 Japan time, with results in mid-June and placements between 1 October 2027 and 31 March 2028. The spring cycle closes each 15 October",
    deadlineMonths: [4, 10],
    closes: "2027-04-15",
    url: "https://www.oist.jp/admissions/research-internship/apply-research-internship",
    checked: "2026-09",
    why: "A fully funded four-to-six-month placement in a real laboratory, open to undergraduates, at an English-language graduate university with world-class neuroscience and computational biology. Two intakes a year rather than one, so missing a deadline costs six months instead of twelve. The catch that filters most Indian applicants is not academic: it is that you need written permission from your medical college to be away for four months, and that has to be negotiated long before the deadline.",
    reqs: [
      "In the last two years of a bachelor's degree, in any year of a master's, or already graduated. For MBBS that means the later professional years, and a recent graduate can still apply",
      "Formal written permission from your medical college. This is the real gate; start it early",
      "English proficiency; TOEFL and IELTS are optional, not required",
      "Statement of purpose of no more than 250 words. The limit is strict",
      "One to three recommendation letters, uploaded by the referees themselves through the portal",
      "Passport, transcripts, enrolment certificate and CV, all as PDFs"
    ],
    steps: [
      "Go to the faculty and project availability page first and pick two or three units that genuinely match you — computational neuroscience, molecular genetics, human evolutionary genomics. A named unit is what makes the application competitive.",
      "Start the college permission letter before anything else. Four to six months away mid-MBBS needs your Dean's sign-off, and that conversation takes weeks. Every other document is easy by comparison.",
      "Create the portal account and enter your referees' emails EARLY. They upload directly, on their own schedule, and the deadline is on the letter arriving — not on you sending the request.",
      "The 250-word statement is the hard part precisely because it is short. Say what you want to accomplish and how it fits where you are going. Nothing else fits.",
      "Pay the ¥5,000 fee and submit. Deadlines: 15 October for placements the following April–September, 15 April for October–March.",
      "Confirm current fees, cycle dates and eligibility on the OIST admissions page — internship terms are revised between cycles."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "epfl-summer",
    name: "Summer Research Program, School of Life Sciences",
    org: "EPFL — École Polytechnique Fédérale de Lausanne",
    type: "research", country: "Switzerland", city: "Lausanne",
    fields: ["neuro", "compbio", "biochem", "genomics", "global", "onco"],
    stages: ["clin", "intern"], funding: "full",
    money: "Salary, travel and accommodation covered for the eight weeks",
    duration: "8 weeks, July to August",
    window: "The call for summer 2027 closed on 15 November 2026, and results reach applicants by the second week of December. The programme runs from 5 July to 27 August 2027; the next call should open around September 2027",
    deadlineMonths: [9, 10, 11],
    url: "https://www.epfl.ch/schools/sv/education/summer-research-program/",
    checked: "2026-10",
    why: "Eight paid weeks inside one of Europe's strongest life-science schools — the Brain Mind Institute, the Global Health Institute, ISREC for cancer research — with travel and housing covered. Eight weeks fits an Indian summer vacation without needing leave from your college, which is what makes it far more practical mid-MBBS than a four-month placement. The bar is academic standing: a GPA of 3.75 out of 4 or the top 5 per cent of your class.",
    reqs: [
      "At least two years of undergraduate study completed — 1st and 2nd professional MBBS satisfies this",
      "A GPA of 3.75/4.0 or the top 5 per cent of your class, and a degree in the life sciences or a related field with a life-science career in mind",
      "Academic CV of one to two pages: research experience, relevant coursework, technical skills",
      "Official transcripts for every completed MBBS year",
      "One recommendation letter from a research mentor or faculty member",
      "Short essays written directly in the portal on your background and lab preferences"
    ],
    steps: [
      "Read the participating units before you register and name real preferences. 'Life sciences' as a stated interest reads as no interest.",
      "The annual deadline is 15 NOVEMBER, for a programme running the following July and August. That is eight months of lead time and it is the single most misquoted date in this index — aggregator sites still repeat a January deadline that is not EPFL's. Confirm it on the School of Life Sciences page each year.",
      "Enter your referee's email as soon as you register, so the letter is not the thing that misses the deadline.",
      "Say plainly in the essay that you are a medical student. A clinical perspective is a differentiator in a pool of biology undergraduates, not a handicap.",
      "Eight weeks in July and August maps onto the Indian summer break — check your own college calendar against it before applying, not after."
    ],
    zeroCost: true, indiaSpecific: false, competitiveness: "high", workExp: 0
  }
);

window.DB.funding.push(
  {
    id: "travel-grants-gov",
    name: "Government travel grants — ICMR, CSIR and ANRF (formerly SERB)",
    org: "Dept of Health Research · CSIR-HRDG · Anusandhan National Research Foundation",
    type: "scholarship", country: "Any", city: "Wherever the conference is",
    fields: ["pubhealth", "clinical", "neuro", "psych", "genomics", "biochem", "global", "infect", "onco"],
    stages: ["clin", "intern", "grad", "pg"], funding: "full",
    money: "ICMR up to ₹1,50,000 · CSIR 100% economy airfare · ANRF airfare, visa, airport taxes and registration up to ₹50,000",
    duration: "The length of the conference",
    window: "File 60–90 days before the conference. ANRF/SERB will not accept it outside that window at all",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://www.icmr.gov.in/international-travel-by-non-icmr-scientists",
    why: "This is the single most under-used route to a first foreign experience, and it inverts the usual problem. You do not need a scholarship, an admission offer or savings. You need an abstract accepted somewhere abroad, and the Government of India will reimburse the flight — up to ₹1.5 lakh under ICMR. What stops people is never the money and almost never the merit. It is that the application had to be filed sixty days before the conference and nobody told them, so they found the scheme three weeks out and were already ineligible.",
    reqs: [
      "An accepted oral or poster paper at an international conference, as lead or single author",
      "ICMR: no ICMR travel support in the past three years, and applications must reach them at least two weeks before the conference",
      "CSIR and ANRF: under 35 years of age. ICMR treats 35 as the young-scientist line too, measured on the date of the conference rather than the date you apply",
      "An endorsement or no-objection letter from your college Dean — allow weeks for this",
      "A flight quotation from a government-approved agent: Balmer Lawrie, Ashok Travels or IRCTC. A private booking site quote is rejected",
      "Conference acceptance letter, abstract, conference brochure, one-page CV, and age proof"
    ],
    steps: [
      "Submit the abstract first. Everything here is downstream of an acceptance letter, and acceptances usually arrive three to five months before the meeting, which is exactly the window these schemes need.",
      "The day the acceptance arrives, start the Dean's endorsement letter and the government travel-agent quote in parallel. Those two are the slow items and they are the ones that make people miss the window.",
      "File 60 to 90 days ahead. ANRF enforces both ends of that window — too early is rejected as firmly as too late. ICMR is the more forgiving of the three: its own minimum is two weeks before the conference, and it accepts on a rolling basis, so if a deadline has run away from you ICMR is the one still worth filing.",
      "Pick the right scheme rather than applying to all three: ICMR for health research, CSIR for the broader sciences, ANRF/SERB for young researchers under 35. They cover overlapping ground and duplicate applications are noticed.",
      "These are reimbursements, not advances. You pay for the ticket and claim it back afterwards with boarding passes and receipts, so plan the cash flow or ask your department about an advance.",
      "Verify current caps, forms and portal addresses on each scheme's own site before you file. The ICMR portal has already moved once, from sts.icmr.org.in to schemes.dhr.gov.in."
    ],
    indiaSpecific: true, competitiveness: "accessible", workExp: 0
  }
);

window.DB.study.push(
  {
    id: "guarantee-abroad",
    name: "How to guarantee one funded trip abroad before you graduate",
    org: "A sequence, not an institution",
    type: "skill", country: "India", city: "Starting where you are",
    fields: ["clinical", "pubhealth", "psych", "neuro", "global"],
    stages: ["pre", "clin", "intern", "grad"], funding: "full",
    money: "The whole point is that it can cost you nothing. Conference travel is reimbursable; research internships pay",
    duration: "12–18 months from starting to boarding",
    window: "Begin any time — the sequence is what matters, not the month",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://schemes.dhr.gov.in/",
    why: "Most students treat going abroad as a lottery they enter once, in final year, by applying to something enormous. It is better understood as a pipeline with three independent inlets, and you only need one of them to open. Run all three at once and the odds stop looking like a lottery. The order below is deliberate: it starts with the thing that is entirely within your control and needs nobody's permission.",
    reqs: [
      "An abstract you can submit. An audit, a case series or an ICMR-STS project all qualify",
      "One faculty member who will put their name to your work",
      "A passport, obtained in year one and not in the week you need it",
      "Roughly 18 months of runway before you want to travel"
    ],
    steps: [
      "Get the passport now, in your first or second year, before there is any reason to. It expires in ten years and it is the single most common reason a student cannot act on an opportunity that arrives with six weeks' notice.",
      "Inlet one, and the one you control: produce something presentable. An ICMR-STS project, a departmental audit, a case series. It does not need to be novel; it needs to exist and to have a supervisor's name on it.",
      "Submit that abstract to an international conference with a student category. Acceptance rates for student posters are far higher than people assume, and an acceptance letter is the key that unlocks the government travel grants.",
      "The moment it is accepted, file for ICMR, CSIR or ANRF/SERB travel support — 60 to 90 days ahead, with the Dean's letter and a government travel-agent quote. This is the cheapest, highest-probability route abroad that exists for an Indian medical student.",
      "Inlet two, running in parallel: apply to the summer research programmes that pay. EPFL closes 15 November for the following summer; OIST runs two intakes; the IISER and IAS summer fellowships run on similar timelines inside India as a fallback. Note how early that EPFL date is. An Indian summer break in June needs an application submitted the previous November.",
      "Inlet three: ask. Email three researchers abroad whose papers you have actually read, with one specific question and a concrete offer of what you would do for eight weeks. A self-funded 'no' costs nothing to receive, and unfunded lab invitations are what many travel grants are then used for.",
      "Negotiate college permission before you need it. For anything longer than a summer break, the Dean's sign-off is the real bottleneck — not admission, not money.",
      "Keep every acceptance letter, certificate and abstract-book page. The second trip is much easier than the first, and this is the evidence that makes it so."
    ],
    indiaSpecific: true, competitiveness: "accessible", workExp: 0
  },
  {
    id: "goettingen-neuro",
    name: "MSc/PhD Neurosciences, Göttingen (an International Max Planck Research School)",
    org: "University of Göttingen with its Medical Center, two Max Planck Institutes, the European Neuroscience Institute and the German Primate Center",
    type: "phd", country: "Germany", city: "Göttingen",
    fields: ["neuro", "psych", "compbio", "biochem"],
    stages: ["intern", "grad"], funding: "partial",
    money: "No tuition, only a semester fee of about €485 that includes a Deutschlandticket. The programme cannot pay MSc students a stipend, so the first year needs a DAAD or other scholarship or your own money (living costs about €900 a month). PhD students are usually employed and paid by their host lab",
    duration: "An intensive first year of courses and lab rotations, then an MSc thesis or the fast track straight into a PhD",
    window: "Applications are open from 20 September 2026 to 15 January 2027 (midnight CET), with letters of recommendation due by 18 January. Online interviews follow on 1 to 5 February and 15 to 19 February 2027, and decisions come by early March. Courses start in October 2027",
    deadlineMonths: [9, 10, 11, 12, 1],
    closes: "2027-01-15",
    url: "https://www.uni-goettingen.de/en/665828.html",
    checked: "2026-10",
    why: "One of the few neuroscience doctorates in Europe whose entry rule names medicine outright: a bachelor's or equivalent of 120 credits in biology, physics, medicine, psychology or a closely related subject. It is taught in English with no German needed, it is run jointly with the Max Planck Institutes for Multidisciplinary Sciences and for Dynamics and Self-Organization, and its first year is a structured course with rotations through labs before you commit to one. The honest catch is money: the MSc phase is not funded by the programme, which is why it sits below the salaried doctorates in this index.",
    reqs: [
      "A bachelor's degree or equivalent of 120 credits at the time of application, in biology, physics, medicine, psychology or a closely related discipline. Your degree must be conferred before courses start in October, so this suits interns and graduates",
      "Very good English; a test score is recommended but not required if you were taught in English",
      "A CV with photo, your transcript and two referees, who are emailed automatically when you submit",
      "Basic knowledge of neurobiology, biochemistry and cell biology, cognitive science and molecular biology for the interviews"
    ],
    steps: [
      "Read the faculty list and pick up to five research groups whose papers you can actually discuss.",
      "Ask two referees now: their letters must arrive by 18 January, and the request only goes out once you submit.",
      "Apply in parallel for a DAAD master's scholarship, since the programme cannot fund the first year.",
      "Revise neurobiology, biochemistry and cell biology before the February interviews, which test background knowledge with short questions."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 0
  }
);

/* ─────────────────────────── grades ─────────────────────────── */

window.DB.impact = window.DB.impact || {};
Object.assign(window.DB.impact, {
  "travel-grants-gov": { t: 1, odds: "High, and badly under-applied", effort: "15 hrs once the abstract is accepted", note: "The Government of India will reimburse your flight to an international conference — up to ₹1.5 lakh under ICMR — and almost nobody claims it. The failure is never merit or money; it is that the application closes 60 days before the conference and students find the scheme three weeks out." },
  "guarantee-abroad":  { t: 1, odds: "Near-certain if all three inlets run at once", effort: "18 months, spread thin", note: "Going abroad is not a lottery entered once in final year. It is three independent pipelines, and one opening is enough. Rated top tier because it costs nothing and it is the entry that makes the rest of this index reachable." },
  "epfl-summer":       { t: 1, odds: "Competitive — roughly top 5–10% of your class", effort: "20 hrs", note: "Paid, housed, eight weeks inside one of Europe's best life-science schools — and it lands in July and August, so it fits the Indian summer break without needing leave from your college. That timing is what makes it more practical mid-MBBS than anything longer." },
  "goettingen-neuro":  { t: 2, odds: "Selective: about a quarter of applicants reach the first interviews and about half of those the final stage", effort: "A form, two referees and two rounds of online interviews", note: "A Max Planck neuroscience doctorate that names medicine in its entry rule. Tier 2 rather than 1 because the first year is unfunded unless you win a scholarship." },
  "oist-internship":   { t: 2, odds: "Competitive, with two shots a year", effort: "25 hrs plus the permission letter", note: "Four to six funded months in Okinawa, and two intakes a year rather than one. The gate is not academic. It is getting your medical college to release you for four months, which has to be negotiated months before the deadline." }
});

/* ─── WHO, global health policy and digital health, added September 2026.
   The index was strong on degrees and scholarships and thin on the layer
   above them: who actually sets health policy, and how a clinician gets into
   that room. Every one below verified against the organisation's own page.

   Checked and deliberately NOT added: Fellows@EMRO, which several roundups
   offer to Indian applicants. It is the WHO Eastern Mediterranean Region.
   India is in South-East Asia (SEARO), so an Indian doctor is outside it
   before anything else is considered. ─── */
window.DB.research.push(
  {
    id: "openwho",
    name: "OpenWHO and the WHO Academy — free courses with a WHO certificate",
    org: "World Health Organization",
    type: "research", country: "Online", city: "Anywhere",
    fields: ["pubhealth", "global", "infect", "systems", "env"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "free",
    money: "Free · no fee, no entrance test, no English test",
    duration: "Self-paced, hours to weeks per course",
    window: "Open permanently · no deadline and no cohort to miss",
    url: "https://openwho.org/",
    why: "WHO's own learning platform, open to anyone in any country, in more than twenty languages, and it issues a certificate carrying the WHO name. For a second-year with no budget and no contacts, this is the cheapest credible line you can add to a CV this month, and it is the one that makes an email to a global health researcher read as serious rather than speculative.",
    reqs: [
      "None. No degree stage, no nationality restriction, no fee",
      "An email address and enough bandwidth for text and slides"
    ],
    steps: [
      "Pick courses that match a named ambition rather than collecting certificates. Three deep ones in epidemic preparedness read as a direction; fifteen scattered ones read as a hobby.",
      "Do the outbreak and epidemic courses before an outbreak, not during. They are written by the people who ran the responses and are the closest thing to field training you can get from a bedroom.",
      "The WHO Academy is the newer, more structured sibling of OpenWHO and is worth checking alongside it for longer programmes.",
      "Put the certificate in the education section of your CV with the issuing body spelled out in full, and be ready to say in an interview what you actually learned from it."
    ],
    zeroCost: true, indiaSpecific: false, competitiveness: "accessible", workExp: 0
  },
  {
    id: "cpigh-policy",
    name: "Global Health Policy Fellows Programme",
    org: "Center for Policy Impact in Global Health, Duke University",
    type: "fellowship", country: "Global", city: "Remote and Durham, USA",
    fields: ["pubhealth", "global", "systems"],
    stages: ["pg"], funding: "paid",
    money: "Paid fellowship · stipend set per cohort",
    duration: "2–5 months of in-country preparation, then 8 weeks on site at Duke",
    window: "The Center's page says the application process is currently closed and gives no next date (checked September 2026)",
    deadlineMonths: [],
    noOpenCall: true,
    url: "https://centerforpolicyimpact.org/about/fellows-program/",
    checked: "2026-09",
    why: "A paid policy fellowship that names India in its own list of focus countries, alongside Ghana, Kenya, Myanmar, Nigeria and Sri Lanka. Most global health policy work is done to countries like yours by people from somewhere else; this is one of the few doors built the other way round, and it is aimed at health financing and governance rather than bench research. It is a mid-career door: the Center asks for a master's and five years of relevant work, and its call is closed at present, so treat it as a target for later rather than something to apply to now.",
    reqs: [
      "At least a master's degree and at least five years of relevant work experience",
      "From a low- or middle-income country, with India among the countries given preference",
      "A background in health policy, health financing and delivery, or government financing of health services",
      "Available to be a resident fellow at Duke University in Durham, North Carolina, for the on-site phase",
      "Experience conducting health research, quantitative or qualitative, is preferred rather than required"
    ],
    steps: [
      "Read two of the Center's own working papers before applying and reference them specifically. The applicant pool here is small enough that a generic letter is obvious.",
      "If your background is purely clinical, build one piece of health-systems work first. A costing exercise, a district-level access audit, an analysis of an existing NSSO or NFHS dataset. The open-data entry in this index is where to start tonight.",
      "Health financing is the part clinicians consistently skip and the part this field actually runs on. A free course in health economics closes more of the gap than another clinical posting.",
      "Watch their page directly. This role is not advertised through the usual scholarship aggregators."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 5
  },
  {
    id: "dth-lab",
    name: "DTH-Lab Fellowship — digital health governance",
    org: "Digital Transformations for Health Lab",
    type: "fellowship", country: "Global", city: "Remote",
    fields: ["pubhealth", "global", "systems", "compbio"],
    stages: ["clin", "intern", "grad"], funding: "stipend",
    money: "Supported fellowship · terms set per call",
    duration: "Project-length, alongside study or work",
    window: "Applications have opened in the spring, with an April close in the last cycle",
    deadlineMonths: [3, 4],
    url: "https://www.dthlab.org/research-fellows",
    why: "Digital health is being governed right now, by a small number of people writing the rules for data, AI and platforms in health systems. This fellowship exists specifically to put students and early-career researchers from low- and middle-income countries in that conversation instead of leaving them to inherit its conclusions.",
    reqs: [
      "Students or early-career researchers aged 30 or under",
      "Based in a low- or middle-income country, which includes India",
      "An interest in policy and governance rather than in building the technology itself"
    ],
    steps: [
      "The age ceiling is real and it is 30, which makes this one of the few things in this index that is genuinely easier to reach as a student than as a consultant. Do not save it for later.",
      "You do not need to code. The work is governance, and a clinician who can explain what a data rule does to a real patient is the rarer contributor.",
      "Read the Lab's published reports before writing. Their output is short, specific, and tells you exactly what kind of thinking they want.",
      "Pair this with the WHO digital health material and one open-data project, so the application shows a line of interest rather than a single application."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "takemi-harvard",
    name: "Takemi Program in International Health",
    org: "Harvard T.H. Chan School of Public Health",
    type: "fellowship", country: "USA", city: "Boston",
    fields: ["pubhealth", "global", "systems"],
    stages: ["pg"], funding: "self",
    money: "The programme gives no funding, so you bring your own. For the J-1 visa Harvard asks you to show US$36,410 for the year, and says that is not enough to live on in Boston",
    duration: "11 months from 1 August",
    window: "Applications for 2027–28 close on 31 December 2026 at midnight US Eastern time; decisions are made in mid-February and candidates hear by March",
    deadlineMonths: [10, 11, 12],
    closes: "2026-12-31",
    url: "https://www.hsph.harvard.edu/takemi-program/",
    why: "A year at Harvard to work on health systems, aimed squarely at people who will go back and run them. Worth knowing about early even though you cannot apply yet, because it changes what a mid-career plan looks like: the people who get this spent their twenties building a health-systems record, not only a clinical one.",
    reqs: [
      "Mid-career health professionals and scholars. This is not an entry-level route",
      "A completed graduate degree and a record of publications",
      "A track record in health systems, policy or health economics",
      "A defined research project to pursue during the year"
    ],
    steps: [
      "File this under 'later' deliberately, then work backwards from it. The record it requires takes a decade to build and almost none of it is clinical.",
      "Find the money before the place. The programme itself gives none, so a grant, an employer or a national fellowship has to carry the year.",
      "The Takemi fellows list is public. Read where five of them worked before their year, and you have an unusually honest map of what this career actually looks like.",
      "In the meantime, the routes that lead here are in this index already: an MPH, a health-systems research post, or the Duke policy fellowship above."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 5
  }
);

Object.assign(window.DB.impact, {
  "openwho":        { t: 3, odds: "Open to everyone, always", effort: "Hours per course, free", note: "The cheapest credible line you can add to a CV this month, and the one that makes a cold email to a global health researcher read as serious. Three deep courses beat fifteen scattered ones." },
  "cpigh-policy":   { t: 2, odds: "Small pool, and India is a named focus country", effort: "A master's and five years of health-systems work first", note: "Most global health policy is done to countries like yours by people from elsewhere. This is one of the few doors built the other way round, and it is paid, but it asks for a master's and five years' experience and its call is closed at present." },
  "dth-lab":        { t: 2, odds: "Small cohort, narrow eligibility that works in your favour", effort: "An application and a reading week", note: "Aged 30 or under and based in an LMIC. A ceiling that makes this easier as a student than it will ever be again. Digital health rules are being written now; this is a seat at that table." },
  "takemi-harvard": { t: 2, odds: "Mid-career only — years away for a student", effort: "A decade of health-systems record", note: "Listed so you can aim at it, not apply to it. Read where its fellows worked before their year and you have a map of the career." }
});

/* UN-system entry routes, added September 2026. The index had WHO and nothing
   else from the UN, which left out the two doors a student can actually walk
   through without a postgraduate degree. */
window.DB.research.push(
  {
    id: "unicef-intern",
    name: "UNICEF Internship Programme",
    org: "United Nations Children's Fund",
    type: "fellowship", country: "Global", city: "Country offices and headquarters",
    fields: ["pubhealth", "global", "nutrition", "systems", "repro"],
    stages: ["clin", "intern", "grad", "pg"], funding: "stipend",
    money: "Paid: a monthly stipend, set by duty station · a one-time lump sum towards travel and visa costs when funding allows · no application fee",
    duration: "6 to 26 weeks",
    window: "No single deadline — posts appear continuously on the careers portal",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://www.unicef.org/careers/internships",
    checked: "2026-09",
    why: "A paid UN internship open to every nationality, with health, nutrition and WASH among the posted fields, and it takes people still enrolled or within two years of graduating. Most students assume the UN is closed to them until they have a masters and a decade of work. This one is not, and it posts all year.",
    reqs: [
      "At least 18 and enrolled in an undergraduate, graduate or PhD programme, or graduated within the past two years",
      "Fluency in one UNICEF working language: English, French or Spanish",
      "Open to all nationalities, so Indian students and recent graduates are eligible",
      "No application fee at any stage"
    ],
    steps: [
      "Treat the careers portal as a feed rather than a deadline. Posts appear all year, so check it fortnightly instead of waiting for a cycle that does not exist.",
      "Filter for health, nutrition and WASH, and read the country-office posts as seriously as the headquarters ones. A field office gives you more responsibility and less competition.",
      "The two-year post-graduation window is the part people miss. If you are in internship year, this is open to you now and closes quietly two years after you qualify.",
      "Internships can be full-time or part-time. Check each post's terms, because the part-time option is what makes one fit around clinical postings."
    ],
    indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "un-online-volunteer",
    name: "UN Online Volunteering",
    org: "United Nations Volunteers",
    type: "research", country: "Online", city: "Anywhere",
    fields: ["pubhealth", "global", "systems", "env"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "free",
    money: "Unpaid, and free to join · no travel, no relocation, no fee",
    duration: "Assignment-length, typically weeks",
    window: "Assignments are posted continuously on the volunteering platform",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://app.unv.org/",
    why: "Real assignments with UN agencies and partner organisations, done from a laptop in a hostel room, with research and analysis among the commonest tasks. It is unpaid, and it is still the fastest way to put an actual UN agency on a CV before you have a degree that would let you apply for anything else there.",
    reqs: [
      "Open to any country and any age over 18",
      "No fee, no degree requirement, no relocation",
      "Reliable internet and the ability to hold a deadline without supervision"
    ],
    steps: [
      "Filter for research, data and writing assignments rather than translation, unless language work is genuinely your strength. Research tasks are the ones that produce something you can point at afterwards.",
      "Finish what you start. The whole value is the reference at the end, and an abandoned assignment is worse than none.",
      "Ask, at the outset, whether your contribution will be named in whatever gets published. Sometimes it is, and that is worth more than the hours.",
      "Run this alongside the free WHO courses rather than instead of them: the certificate shows you learned the material, the assignment shows someone trusted you with it."
    ],
    zeroCost: true, indiaSpecific: false, competitiveness: "accessible", workExp: 0
  }
);

Object.assign(window.DB.impact, {
  "unicef-intern":       { t: 2, odds: "Posts all year, so the real limit is how often you look", effort: "An application per post; no fee", note: "A PAID UN internship open to every nationality, taking people still enrolled or within two years of graduating. Most students write the UN off until they have a masters; this door is open now and shuts quietly two years after you qualify." },
  "un-online-volunteer": { t: 3, odds: "Accessible. The constraint is finishing, not getting in", effort: "Weeks of unpaid but real work", note: "Unpaid, and still the fastest way to get an actual UN agency onto a CV before you hold a degree that would let you apply there. Pick research assignments and finish them; the reference is the point." }
});

/* ─── Youth health leadership, added September 2026. The index had 177 entries
   and not one route into the rooms where health policy gets argued, which is
   the gap a student feels hardest: everything here was "apply, wait, maybe
   get in" and nothing was "you can join this on Tuesday". All three below are
   open DURING MBBS. ─── */
window.DB.research.push(
  {
    id: "un-mgcy",
    name: "UN Major Group for Children and Youth — individual membership",
    org: "United Nations, Department of Economic and Social Affairs",
    type: "research", country: "Global", city: "Online, with UN meetings worldwide",
    fields: ["pubhealth", "global", "systems", "env"],
    stages: ["pre", "clin", "intern", "grad"], funding: "free",
    money: "Free to join · some UN meetings fund youth delegates, most do not",
    duration: "Ongoing, as much or as little as you give it",
    window: "Open continuously · register whenever you are ready",
    url: "https://www.unmgcy.org/get-involved",
    why: "The UN's own youth constituency for sustainable development negotiations, and it takes INDIVIDUALS aged 30 and under, free, without requiring you to represent an organisation. Almost everything else in this index is an application you might lose. This is a door you can walk through this week, and it is the only realistic way a second-year in India starts reading UN health texts as a participant rather than as an outsider.",
    reqs: [
      "Aged 30 and below",
      "Individual membership exists specifically for people who do not represent a youth organisation",
      "Free, with no fee at any stage",
      "Working English, and the patience for UN process documents"
    ],
    steps: [
      "Register as an individual, then join a working group rather than lurking on the mailing list. The constituency is large and nothing finds you; you find it.",
      "Read one negotiation text end to end before your first call. UN drafting is a dialect, and an hour spent learning it is the difference between listening and contributing.",
      "The health-adjacent work sits across several SDG streams rather than in one health box. Follow the stream, not the label.",
      "Written inputs are where a student actually influences anything. Submissions are read; attendance is not.",
      "This is also the cheapest credential in the index for a very specific purpose: it makes a later WHO or UNICEF application read as continuation rather than as a first attempt."
    ],
    zeroCost: true, indiaSpecific: false, competitiveness: "accessible", workExp: 0
  },
  {
    id: "who-youth-council",
    name: "WHO Youth Council — and why you cannot join it directly",
    org: "World Health Organization",
    type: "research", country: "Global", city: "Geneva and online",
    fields: ["pubhealth", "global", "systems"],
    stages: ["clin", "intern", "grad", "pg"], funding: "free",
    money: "Unpaid · WHO covers meeting costs for seated organisations",
    duration: "Two-year terms",
    window: "Organisations only. The call for the 2026-2028 term ran 12 to 30 June 2026, so the next is not expected before 2028",
    deadlineMonths: [],
    noOpenCall: true,
    url: "https://www.who.int/initiatives/who-youth-engagement/who-youth-council",
    checked: "2026-09",
    why: "WHO's own youth advisory body, and it is listed here mostly to correct a misunderstanding that wastes people's time. Seats go to ORGANISATIONS, not to individuals: youth-led groups, youth-focused organisations and youth chapters of larger bodies, with WHO Civil Society Commission membership required first. No matter how good you are, you cannot apply as a medical student. What you can do is be the person inside an organisation that holds a seat, which is a completely different and much more reachable plan.",
    reqs: [
      "Applicants are organisations, not people. An individual application is not possible",
      "Youth-led, youth-focused, or a youth chapter of a larger international organisation",
      "Membership of the WHO Civil Society Commission is required before the expression of interest",
      "Terms run two years, so a missed call means waiting for the next one"
    ],
    steps: [
      "Stop trying to apply as yourself. That is the whole reason this entry exists.",
      "Get active in a body that already sits at this table or could: IFMSA is the obvious one for a medical student, and it is in this index.",
      "Inside that organisation, take the role nobody wants: the one that writes submissions and attends the unglamorous calls. Delegations are chosen from people who have already done the work.",
      "Watch for the next expression-of-interest call between terms, and have the Civil Society Commission membership sorted before it opens rather than during it."
    ],
    zeroCost: true, indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "oyw-health",
    name: "One Young World health scholarships",
    org: "One Young World and its health partners",
    type: "conference", country: "Global", city: "Summit city changes each year",
    fields: ["pubhealth", "global", "psych", "systems", "repro"],
    stages: ["clin", "intern", "grad", "pg"], funding: "full",
    money: "Partner health scholarships pay the summit place, economy flights, hotel and meals. The flagship Leading Scholarship decides travel and accommodation case by case",
    duration: "A four-day summit (Cape Town, 3–6 Nov 2026), then ambassador membership",
    window: "Health partner streams run in spring (Sandoz's ran 23 March to 27 April in 2026). The Leading Scholarship round for the 2026 summit closed on 31 October. In December the only 2027 round on the page was Generation Regen, a climate stream closing 24 February 2027, so the health streams are still to come",
    deadlineMonths: [3, 4, 6, 7, 8, 9, 10],
    url: "https://www.oneyoungworld.com/scholarships",
    checked: "2026-12",
    why: "Fully funded routes for young people already doing health work, covering flights and a hotel rather than just the ticket. It is the closest thing in this index to a shortcut into a global health network, and unlike most of what is here it rewards what you have already built rather than what you have studied. It is also crowded: One Young World reports 74,847 applications for 554 scholarships in 2024.",
    reqs: [
      "Sandoz health scholarship: aged 18 to 30. Leading Scholarship: aged 18 to 35",
      "Demonstrable impact on a health problem: a project you actually ran, not a project you plan",
      "Each partner stream has its own theme; the 2026 health stream was access to medicines and care",
      "Applications are individual and free"
    ],
    steps: [
      "Start the project before you start the application. Every one of these streams asks what you have already changed, and that is the part that cannot be written the night before a deadline.",
      "Read the individual scholarship pages rather than the index. The streams differ sharply in theme and in who funds them, and applying to the wrong one wastes the cycle.",
      "Scale is not the test. A well-measured intervention in one district reads better than a vague national ambition, and the measurement is what most applications lack.",
      "If you miss the year, the work still counts. These calls repeat annually and a project with twelve more months behind it is a materially stronger application."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 0
  }
);

Object.assign(window.DB.impact, {
  "un-mgcy":          { t: 2, odds: "Open — registration, not selection", effort: "Free to join; the work is turning up", note: "The UN's own youth constituency, taking INDIVIDUALS aged 30 and under, free. Almost everything else here is an application you might lose; this is a door you can walk through this week. Written submissions are what count, not attendance." },
  "who-youth-council": { t: 3, odds: "Closed to individuals entirely", effort: "Years inside an organisation that holds a seat", note: "Listed to correct a misunderstanding that wastes people's time: seats go to ORGANISATIONS, not individuals, and Civil Society Commission membership comes first. The reachable plan is to be the person inside a body that already sits there." },
  "oyw-health":        { t: 1, odds: "About 1 in 135 across all 2024 scholarships", effort: "A real project, then one application", note: "The health streams pay flights and a hotel. The rare thing here that rewards what you have built rather than what you have studied." }
});

/* ────────────────────────────────────────────────────────────────────
   UN-system additions, September 2026. Both checked against the
   organisation's own documents: UNV's Conditions of Service and its
   2026 proforma guidelines, and IARC's own call pages.
   ──────────────────────────────────────────────────────────────────── */
window.DB.research.push(
  {
    id: "unv-international",
    name: "International UN Volunteer assignments, including medical posts",
    org: "United Nations Volunteers (UNV)",
    type: "fellowship", country: "Global", city: "UN missions and agency offices worldwide",
    fields: ["global", "pubhealth", "clinical", "infect"],
    stages: ["intern", "grad", "pg"], funding: "stipend",
    money: "A monthly living allowance (2026 base rate for Specialists USD 1,970, adjusted for the duty station), a settling-in grant, travel, and medical and life insurance",
    duration: "Youth assignments 6 months to 2 years; Specialist assignments usually 6 to 24 months",
    window: "Assignments are posted continuously on UNV's platform; each has its own closing date",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://app.unv.org/",
    checked: "2026-09",
    why: "The paid, on-site version of UN volunteering, and a different thing from the online programme. Medicine is one of UNV's listed professional categories, alongside humanitarian and HIV work, so doctors are recruited for missions and agency offices. It is one of the few ways a young Indian doctor can work inside a UN operation, with the allowance, travel and insurance covered, without first passing a competitive exam India is not eligible to sit.",
    reqs: [
      "UN Youth Volunteer: aged 18 to 29 for the whole assignment. With under two years of experience, Youth assignments are the only ones open to you",
      "UN Volunteer (Specialist): at least 25, and typically two or more years of relevant experience. Each post sets its own requirements, and clinical posts will ask for registration and experience",
      "You cannot serve in a country whose nationality you hold, so an international assignment is always outside India"
    ],
    steps: [
      "Create a profile on UNV's platform and set alerts for medical, health and humanitarian assignments. Posts close individually, so the alert is the deadline.",
      "Count your experience honestly. Between 25 and 29 with two years behind you, you may apply for both Youth and Specialist posts, which roughly doubles what you can see.",
      "Read the duty station before you apply. Many medical posts are with peacekeeping and humanitarian operations, and the security conditions are part of the job.",
      "The online volunteering programme elsewhere in this index is the step before this one: a finished UN assignment there is evidence a recruiter can check."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 2
  },
  {
    id: "iarc-summer-school",
    name: "IARC Summer School in cancer epidemiology and prevention",
    org: "International Agency for Research on Cancer (IARC), the WHO cancer agency",
    type: "conference", country: "France", city: "Lyon, after an online phase",
    fields: ["onco", "pubhealth", "global"],
    stages: ["grad", "pg"], funding: "partial",
    money: "€450 for someone at an Indian institution, or €200 for an enrolled student. A few IARC scholarships for people at institutions in low- and lower-middle-income countries can cover the fee and the trip",
    duration: "2 to 4 weeks online in May and June 2027, then five days in Lyon: 21–25 June (prevention) or 28 June–2 July (epidemiology)",
    window: "The 2027 call is open and results come from mid-February. IARC's page gives no closing date, and another site lists 10 January 2027, so send yours before then",
    deadlineMonths: [11, 12, 1],
    url: "https://training.iarc.who.int/summer-school-in-lyon-calls",
    checked: "2026-09",
    why: "WHO's cancer research agency teaches epidemiology and prevention to the people who will run cancer registries and screening, and keeps scholarships for applicants from countries such as India. The school runs every two years, so the next chance after this is 2029.",
    reqs: [
      "Physicians, postgraduate students, epidemiologists, statisticians, cancer registry staff and public health specialists",
      "A certificate from the free WHO Academy course that goes with your module, uploaded with the application",
      "A signed letter of support from your supervisor or institution, and a second letter if you want the scholarship"
    ],
    steps: [
      "Finish the free WHO Academy course for your module first. Without its certificate the form cannot be completed.",
      "Pick one module: epidemiology if you are near a registry or a cohort, prevention and early detection if you run or evaluate screening.",
      "Get both letters from your head of department in one visit: the letter of support, and the request for an IARC scholarship."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 1
  },
  {
    id: "un-young-leaders",
    name: "UN Young Leaders for the SDGs",
    org: "United Nations Youth Office",
    type: "fellowship", country: "Global", city: "Remote, with UN events",
    fields: ["global", "pubhealth", "psych"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "none",
    money: "A two-year role alongside the UN Youth Office; the programme page describes no stipend",
    duration: "Two years",
    window: "Biennial. The 2025 call closed 18 April 2025 and the cohort was named on 24 October 2025; no new call is open",
    url: "https://www.un.org/youthaffairs/en/engage/young-leaders-sdgs",
    checked: "2026-09",
    why: "Every two years the UN names 17 young people already leading work on the Goals, and the 2025 cohort, aged 16 to 33, included physicians and people working on mental health. It is recognition for something you have built, not a course you apply your way into: 33,000 people from over 150 countries applied last time. Listed so that the project you start now is old enough to count when the next call opens.",
    reqs: [
      "A real, running initiative with evidence of what it changed",
      "The 2025 cohort ranged from 16 to 33; each call sets its own age rule",
      "Open worldwide, with every region represented"
    ],
    steps: [
      "Bookmark the Youth Office page; future cycles are announced there and nowhere earlier.",
      "Build the record now. A mental-health or health-access project that has run for two years reads very differently from one launched for the application.",
      "Treat it as a long shot with about 1 in 2,000 odds, and put effort first into the funded items in this index."
    ],
    noOpenCall: true,
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "who-youth-video",
    name: "WHO Global Youth Competition: a 90-second video on influenza and COVID-19",
    org: "World Health Organization",
    type: "conference", country: "Global", city: "Online",
    fields: ["pubhealth", "global", "infect"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "free",
    money: "Free to enter. The winners present their video at a global WHO webinar and receive a WHO certificate naming them",
    duration: "One video of up to 90 seconds; winners announced in October",
    window: "The 2026 round ran 3 August to 13 September 2026 (23:45 CEST) and has closed; WHO has not announced a next round",
    url: "https://www.who.int/news-room/events/detail/2026/08/03/default-calendar/global-youth-competition-advocating-for-influenza-and-covid-19-prevention-and-control",
    checked: "2026-10",
    why: "One of the few WHO opportunities a first-year medical student can win outright, with no degree, fee or travel. The 2026 brief asked how you shield your circle from respiratory infections, and wanted videos that tackle myths directly. The prize is small in money and large in signal: a WHO certificate with your name on it and a slot on a global webinar, the kind of line that makes a later WHO internship application read as continuous rather than cold.",
    reqs: [
      "Students or young professionals aged 18 to 35",
      "A video of no more than 90 seconds answering at least one of WHO's prompts; up to three entries, alone or as a team",
      "Anyone who appears on screen must be over 18 and have consented; any use of AI must be declared"
    ],
    steps: [
      "Keep a short film ready rather than waiting for the call. The 2026 window was six weeks long, which is not much time to write, shoot and edit.",
      "Answer the prompt literally. WHO's reviewers score against a rubric that includes impact and how easily the video could be used in a community.",
      "Watch WHO's youth engagement pages and its Health for All Film Festival, which has run a separate Student Film Prize in past editions."
    ],
    noOpenCall: true,
    zeroCost: true, indiaSpecific: false, competitiveness: "high", workExp: 0
  }
);

Object.assign(window.DB.impact, {
  "who-youth-video":    { t: 3, odds: "One winner and up to six runners-up worldwide", effort: "A weekend of filming and a week of editing", note: "Free, open from first year, and ends in a WHO certificate and webinar slot. Keep a film ready; the window is about six weeks." },
  "un-young-leaders":   { t: 4, odds: "17 places, 33,000+ applicants in 2025", effort: "Years of real work, then one application", note: "Recognition, not funding, and a long shot. Worth knowing so a health or mental-health project is mature when the next call opens." },
  "unv-international":  { t: 2, odds: "Competitive per post; posted all year", effort: "A strong profile, then an application per post", note: "Paid, insured UN field work with medicine a listed category. Youth posts take people with under two years of experience." },
  "iarc-summer-school": { t: 3, odds: "Limited places; scholarships go to low-income countries first", effort: "15 hrs, including the online course", note: "A week at WHO's cancer agency with a reduced fee for India. It runs every second year, and this is the year." }
});
