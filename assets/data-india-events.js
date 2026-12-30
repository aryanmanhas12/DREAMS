/* Dreams Counsellor — what you can do without leaving the country.

   The rest of this index points outward. This file exists because the outward
   routes all quietly assume something you may not have yet: that you have stood
   up in front of a room and defended your own work. Almost nobody's first talk
   should be in another country, in a second language, to strangers. It should be
   in your own department, in front of people who already know you.

   So this is the ladder — journal club, institutional research day, state
   chapter, national conference — plus the Indian institutions that will train a
   medical student properly and charge nothing or close to it. NIMHANS, IISc,
   the IISERs, NCBS. These are not the consolation prize for people who cannot
   go abroad. A student who has presented twice at a national society meeting is
   a stronger applicant to everything else in this index than one who has not.

   Facts here; grades at the bottom, as everywhere else. */

window.DB = window.DB || {};
window.DB.research = window.DB.research || [];
window.DB.study = window.DB.study || [];

window.DB.research.push(
  {
    id: "nimhans-training",
    name: "NIMHANS — short courses, observerships and the free Digital Academy",
    org: "National Institute of Mental Health and Neurosciences, Bengaluru",
    type: "research", country: "India", city: "Bengaluru",
    fields: ["psych", "neuro", "pubhealth", "clinical", "global"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "full",
    money: "Digital Academy courses are free or a few hundred rupees · short-term training and observerships charge modest institutional fees · no travel funding, so budget for Bengaluru",
    duration: "A few hours for an online module · 2 weeks to 3 months for observership and short-term training",
    window: "Digital Academy runs continuously · observership and short course applications are reviewed through the year",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://nimhans.ac.in/",
    why: "The best mental health and neuroscience institution in the country will teach you for free, online, right now, and most Indian medical students have never opened the page. The NIMHANS Digital Academy runs proper structured courses in psychiatry, addiction medicine, child mental health and suicide prevention, taught by the people who write the national guidelines. On top of that the institute takes observers and short-term trainees from other colleges. If psychiatry or neurology is where you are heading, a NIMHANS certificate and a named supervisor there is worth more inside India than most foreign summer schools, and it costs a fraction as much.",
    reqs: [
      "Digital Academy courses: an MBBS enrolment is enough for most, and some are open to any health worker",
      "Observership and short-term training: a letter from your Dean or Head of Department, and a specific department you want to sit in",
      "No entrance test for the short courses",
      "Bengaluru accommodation is on you — factor a month's rent into the plan"
    ],
    steps: [
      "Start with the Digital Academy tonight. It is free, it is asynchronous, and finishing two courses gives you something concrete to name in every application in this index.",
      "For an observership, write to a specific department — child and adolescent psychiatry, addiction medicine, neurology — and to a specific consultant whose work you have actually read. A general letter to the institute goes nowhere.",
      "Ask about the ongoing research projects when you write. Observership becomes a data-collection role for many students, and that is how the authorship happens.",
      "Time it to your college holidays, and get the Dean's permission in writing before you book anything.",
      "Confirm current fees and course lists on the NIMHANS site — these change every academic year."
    ],
    zeroCost: true, indiaSpecific: true, competitiveness: "accessible", workExp: 0
  },
  {
    id: "iiser-summer",
    name: "IISER summer research programmes and winter schools",
    org: "IISER Pune, Mohali, Kolkata, Bhopal, Thiruvananthapuram and Tirupati",
    type: "research", country: "India", city: "Pune and other IISER campuses",
    fields: ["biochem", "neuro", "genomics", "compbio", "nutrition"],
    stages: ["pre", "clin", "intern", "grad"], funding: "full",
    money: "Stipend of roughly ₹6,000–10,000 a month plus hostel accommodation; several also reimburse second-class rail fare",
    duration: "6–8 weeks, usually May to July",
    window: "Each IISER sets its own dates. IISER Pune’s summer programme took applications from 2 to 20 February in 2026; watch each institute’s announcements page from January",
    deadlineMonths: [1, 2, 3],
    url: "https://www.iiserpune.ac.in/announcements",
    why: "The IISERs were built to do basic science properly and they run summer programmes that pay you, house you and put you in a working laboratory for two months. IISER Pune's biology and neuroscience groups in particular publish at an international level. The reason to care as a medical student is that this is the cheapest way in the country to find out whether you actually like bench research before you commit a doctorate to it, and a supervisor here writes the reference that makes a foreign application credible.",
    reqs: [
      "Current enrolment in a science or medical degree; MBBS students are eligible and are a smaller part of the pool than you would think",
      "Marks matter for shortlisting — first-year and second-year results are what you have",
      "A short statement naming the laboratory and the problem you want to work on",
      "Some campuses ask for a faculty recommendation"
    ],
    steps: [
      "Read faculty pages before you write anything. Applications that name a specific group and a specific recent paper are shortlisted; generic ones are not.",
      "Apply to several IISERs and to the Indian Academy of Sciences fellowship in the same season. They run on similar timelines and cost you nothing but effort.",
      "Say plainly that you are an MBBS student. Basic-science groups value a clinical perspective and it is a differentiator in a pile of BSc applications, not a handicap.",
      "If nothing comes through the formal route, email individual faculty directly in January asking about an unfunded summer project. It works more often than the formal route for medical students."
    ],
    zeroCost: true, indiaSpecific: true, competitiveness: "medium", workExp: 0
  }
);

window.DB.study.push(
  {
    id: "present-first-paper",
    name: "Your first presentation. The ladder from journal club to a national podium",
    org: "Your own college, then your state chapter, then the national society",
    type: "skill", country: "India", city: "Wherever you already are",
    fields: ["clinical", "pubhealth", "psych", "neuro", "systems"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "full",
    money: "Nothing for the first two rungs. National conference registration for students is usually ₹2,000–6,000, and many societies waive it for presenting authors.",
    duration: "One academic year to climb all four rungs",
    window: "Rolling — your own department's sessions run every month",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://www.icmr.gov.in/",
    why: "Everything else in this index eventually asks you to stand up and defend your own work to people who did not have to be kind to you. That skill is built in a specific order, and the order matters: journal club in your own department, then your institution's research day, then a state chapter meeting, then a national conference. Students who skip to the top rung get destroyed in the question session and quietly stop trying. Students who climb it arrive at their first international abstract already knowing what a hostile question feels like.",
    reqs: [
      "Rung one — journal club: nothing but volunteering. Your department runs one and is usually short of presenters.",
      "Rung two — institutional research day or scientific day: a small project. An ICMR-STS study, an audit, even a well-done case series qualifies.",
      "Rung three — state chapter conference of your specialty society: an accepted abstract, typically 250–300 words.",
      "Rung four — national conference with a student or postgraduate paper session: the same abstract, submitted earlier and judged harder."
    ],
    steps: [
      "Volunteer for the next journal club this month. It is the only rung with no gatekeeper and it is the one that teaches you to stand still and speak slowly.",
      "Turn something you have already done into an abstract. Most students believe they have no data; most students have an audit, a case series or an STS project sitting unused.",
      "Submit to your state chapter first. Acceptance rates are high, the room is smaller, and the questions are gentler, which is exactly what you want for a first podium.",
      "Ask a senior resident to run a mock question session before you go. Two rounds of hostile questions in private is worth more than any amount of slide polishing.",
      "Enter the student or PG award paper category explicitly where one exists. The judging is separate from the main sessions and the competition is people at your own stage.",
      "Keep every certificate and every abstract book page. This is the evidence that fills the 'research experience' box on every application in this index."
    ],
    indiaSpecific: true, competitiveness: "accessible", workExp: 0
  },
  {
    id: "society-conferences-india",
    name: "National society conferences that run student and PG paper sessions",
    org: "ANCIPS · IAPSMCON · IANCON · ASICON · APICON and their state chapters",
    type: "conference", country: "India", city: "A different host city each year",
    fields: ["psych", "neuro", "pubhealth", "clinical", "systems", "infect"],
    stages: ["clin", "intern", "grad", "pg"], funding: "partial",
    money: "Student registration typically ₹2,000–6,000 · many societies waive it for presenting authors and several state chapters fund travel for award-paper finalists",
    duration: "2–4 days",
    window: "Abstract deadlines usually fall 3–5 months before the meeting; most national meetings sit between November and March. ANCIPS 2027 meets in Madurai, 7–10 January 2027",
    deadlineMonths: [7, 8, 9, 10, 11, 12],
    url: "https://www.indianpsychiatricsociety.org/",
    why: "Every major Indian specialty society runs an annual meeting with a paper session judged separately for students and postgraduates, and those sessions are chronically under-subscribed relative to the number of eligible students. This is where a network gets built. The person who chairs your session is often the person who later supervises your thesis or signs your reference. It is also the cheapest place in the world to learn how to answer a question you did not expect.",
    reqs: [
      "Membership of the relevant society, or a proposing member. Most have a low student rate",
      "An accepted abstract, usually 250–300 words, submitted by the earlier abstract deadline rather than the registration deadline",
      "A supervising consultant as co-author for most clinical work",
      "Institutional ethics clearance for anything involving patient data — obtain it before you collect, not before you submit"
    ],
    steps: [
      "Pick the society that matches where you are actually heading. ANCIPS for psychiatry, IAPSMCON for community medicine and public health, IANCON for neurology, ASICON for surgery, APICON for internal medicine.",
      "Find the abstract deadline, not the conference date. It is usually months earlier and it is the only date that matters to you.",
      "Join your state chapter first. State meetings are smaller, cheaper, closer to home, and accept a much higher proportion of student abstracts.",
      "Ask explicitly about travel grants and registration waivers for presenting students. They exist at most societies and are almost never advertised.",
      "Go to the poster hall and talk to people whose posters you actually found interesting. That, not the sessions, is where the collaborations start.",
      "Verify dates, venue and abstract rules on the society's own site each cycle — these move every year."
    ],
    indiaSpecific: true, competitiveness: "accessible", workExp: 0,
    takes: ["abstract"]
  },
  {
    id: "campus-research-culture",
    name: "Research societies, scientific days and campus events at the big institutes",
    org: "AIIMS · IISc Bengaluru · NCBS · JIPMER · CMC Vellore and your own college",
    type: "skill", country: "India", city: "Delhi, Bengaluru, Puducherry, Vellore and everywhere else",
    fields: ["clinical", "biochem", "neuro", "pubhealth", "compbio", "genomics"],
    stages: ["pre", "clin", "intern", "grad"], funding: "full",
    money: "Most campus lectures, open days and research-society events are free. Student festivals charge a small registration.",
    duration: "An evening to a week",
    window: "Through the academic year, concentrated between August and March",
    deadlineMonths: [8, 9, 10, 11, 12, 1, 2, 3],
    url: "https://www.iisc.ac.in/events/",
    why: "The institutions that run India's best science hold public lectures, open days and student research meets, and almost all of them are free to attend and open to anyone who turns up. IISc publishes its seminar calendar openly. NCBS runs public talks. AIIMS departments hold scientific days. Medical students spend years assuming these rooms are closed to them; they are not, and the person you introduce yourself to afterwards is how most Indian research careers actually begin.",
    reqs: [
      "Usually nothing at all for seminars and open days — check whether registration is required and turn up",
      "For a student research festival or paper competition, an abstract and often a small fee",
      "For a campus research society, membership of your own college's society, which typically needs no more than asking"
    ],
    steps: [
      "Put the IISc and NCBS public seminar calendars in your own calendar. They are published openly and cost nothing to attend if you are in Bengaluru.",
      "If your college has no research society, this is the single highest-return thing you can start. A journal club with six people and a shared drive of papers is enough to begin, and it is a leadership line that means something.",
      "Go to the annual open days at IISc, NCBS and the IISERs. They exist specifically to let outsiders in, and the laboratory tours are how you find a summer supervisor.",
      "Introduce yourself to one speaker after every talk with one specific question about their work. This is the entire networking skill and it is learnable.",
      "Ask your own department to let you run a scientific day if there is not one. Organising the event teaches you more than presenting at it."
    ],
    indiaSpecific: true, competitiveness: "accessible", workExp: 0
  },
  /* October 2026, from the owner's own notes. Both read on the official pages
     on 8 October 2026: CAMP's home page and IISc BCL's FAQ. The Bangalore
     Cognition Workshop, from the same notes, names only engineering and
     science students and sits in skipList instead. */
  {
    id: "india-neuro-schools",
    name: "Computational neuroscience schools in India that take medics: CAMP@Pune and IISc's Brain, Computation and Learning",
    org: "IISER Pune (CAMP) · Indian Institute of Science, Bengaluru (BCL)",
    type: "skill", country: "India", city: "Pune and Bengaluru",
    fields: ["neuro", "compbio"],
    stages: ["clin", "intern", "grad", "pg"], funding: "partial",
    money: "CAMP covers accommodation and meals for its 15 days; its FAQ covers travel grants. BCL charges no fee, houses participants and repays students' train fare up to 3AC",
    duration: "CAMP: 15 days in July · BCL: 5 days",
    window: "CAMP@Pune runs each July. Its 2026 school (2 to 16 July) took applications until 7 May after an extension, so expect the 2027 call around March or April. IISc's BCL ran in 2019, 2023 and 2025 and has not announced its next edition",
    deadlineMonths: [3, 4, 5],
    url: "https://camp.iiserpune.ac.in/",
    checked: "2026-10",
    why: "Psychiatry and neurology are moving towards models of how circuits compute, and these are the two Indian schools where the people building those models teach for a fortnight. CAMP, which ran at NCBS as CAMP@Bangalore until 2022, invites final-year undergraduates from all backgrounds alongside PhD students and postdocs. BCL asks for master's students and above, but says clinicians in related areas are encouraged to apply, which makes it one of the few Indian computational meetings that names doctors at all.",
    reqs: [
      "CAMP: a PhD student, master's student, final-year undergraduate or postdoc, from any background; a final-year MBBS student fits the wording",
      "BCL: master's and PhD students, postdocs and faculty in neuroscience, engineering, computer science or AI; exceptionally motivated undergraduates are considered, and clinicians in related areas are encouraged",
      "A statement of why you want the course. CAMP's FAQ answers whether you can apply without a programming or maths background"
    ],
    steps: [
      "Watch camp.iiserpune.ac.in from February. The 2026 call closed on 7 May, after an extension.",
      "Learn enough Python to run a notebook before you apply. Neuromatch Academy's free material is the fastest route, and it is what the other applicants will have done.",
      "Write about a clinical question you want a model to answer. That is the angle no engineering applicant has.",
      "For BCL, check bcl.iisc.ac.in each spring. When an edition is announced, applications close about a month before it starts (1 June for the July 2025 edition)."
    ],
    zeroCost: false, indiaSpecific: true, competitiveness: "medium", workExp: 0
  }
);

/* ─────────────────────────── grades ─────────────────────────── */

window.DB.impact = window.DB.impact || {};
Object.assign(window.DB.impact, {
  "nimhans-training":        { t: 1, odds: "Open now, and free", effort: "A few hours for the first course", note: "The country's best mental health institute teaches structured courses online for nothing, and most Indian medical students have never opened the page. If psychiatry or neurology is the destination, this outranks most foreign summer schools on value and costs a hundredth as much." },
  "present-first-paper":     { t: 1, odds: "Entirely within your control", effort: "One academic year, spread thin", note: "Rated top tier because everything else in this index eventually asks you to defend your own work in a hostile room, and this is the only entry that builds that. The order matters — students who skip to a national podium get taken apart and quietly stop trying." },
  "iiser-summer":            { t: 2, odds: "Competitive, and MBBS students are a small part of the pool", effort: "12 hrs to apply properly", note: "Paid, housed, two months in a real laboratory, and the cheapest way in India to find out whether you like bench work before committing a doctorate to it. Name a specific group and a specific paper or the application goes nowhere." },
  "society-conferences-india":{ t: 2, odds: "Student paper sessions are under-subscribed", effort: "20 hrs including the abstract", note: "The cheapest place on earth to learn to answer a question you did not expect, and the chair of your session is often your future supervisor. Track the abstract deadline, not the conference date. It is months earlier and it is the one that matters." },
  "india-neuro-schools":     { t: 2, odds: "Selective, and medics are rare in the pool", effort: "10 hrs, plus some Python first", note: "Two weeks taught by the people who build models of memory and decision, free once you are in. For a medic heading into psychiatry or neurology research, this is where the computational side starts." },
  "campus-research-culture": { t: 3, odds: "Open to anyone who turns up", effort: "An evening at a time", note: "IISc and NCBS publish their seminar calendars openly and medical students assume the rooms are closed. They are not. Starting a research society at your own college, if none exists, returns more than attending any of it." }
});

/* ── August 2026: the events layer this index was thinnest on ──────────────
   Everything above is a programme you apply to. These are dates in the Indian
   calendar you can put in a diary now. The difference matters, because the
   commonest reason a student here has nothing to show is not that they were
   rejected, it is that nothing was ever on a date. */

window.DB.research.push(
  {
    id: "icmr-intl-fellowship",
    name: "ICMR International Fellowship for Indian Biomedical Scientists",
    org: "Indian Council of Medical Research",
    type: "fellowship", country: "India", city: "Held at an overseas host laboratory",
    fields: ["infect", "genomics", "pubhealth", "clinical", "onco", "neuro"],
    stages: ["pg"], funding: "full",
    money: "US$3,000 a month for Young Scientists, covering accommodation and living · free to apply",
    duration: "3–6 months (Young Scientist) · 10–15 days (Senior Scientist)",
    window: "Annual call through the DHR portal, alongside the other HRD schemes",
    deadlineMonths: [4, 5, 6, 7],
    url: "https://www.icmr.gov.in/icmr-international-fellowship-programme-for-indian-biomedical-scientists",
    why: "Twelve Young Scientist fellowships a year, at three thousand US dollars a month, to work in an overseas laboratory and come back. Twelve is a very small number, and that is the argument for applying, not against it, because the pool that knows this exists is smaller still. It sits alongside the DHR Fellowship Abroad rather than competing with it: this one is ICMR's own biomedical scheme with a stipend attached, and both are advertised on the same portal in the same season, so you can see them in one visit.",
    reqs: [
      "Indian biomedical scientist with a research position — MD/MS/DNB or PhD",
      "A host laboratory abroad that has agreed to take you",
      "Only twelve Young Scientist places and six Senior Scientist places a year",
      "Free to apply, through the DHR e-portal"
    ],
    steps: [
      "Secure the overseas host before the call opens. As with every scheme of this shape, the invitation is the slow part and the form is the fast part.",
      "Check which tier you are applying under. Young Scientist buys you three to six months, which is long enough to learn a technique properly; the Senior route is ten to fifteen days and is for people going to do something specific.",
      "Watch the same DHR portal that carries STS and the Fellowship Abroad. The HRD calls cluster, and one visit in April or May shows you all of them.",
      "Write the proposal around a technique or dataset you cannot access in India. Reviewers are asking what the trip buys that staying would not."
    ],
    zeroCost: true, indiaSpecific: true, competitiveness: "high", workExp: 2
  },
  {
    id: "inyas",
    name: "INYAS — Indian National Young Academy of Sciences membership",
    org: "Under the mentorship of the Indian National Science Academy (INSA)",
    type: "fellowship", country: "India", city: "National, based wherever you work",
    fields: ["global", "systems", "compbio", "pubhealth", "clinical"],
    stages: ["pg"], funding: "none",
    money: "Membership rather than money. A five-year term, with funded meetings and outreach programmes attached",
    duration: "5-year non-renewable term",
    window: "The membership drive for 2027 closed on 31 August 2026. Expect the next call in mid-2027, with a similar end-of-August close",
    deadlineMonths: [6, 7, 8],
    url: "https://inyas.in/become-a-member",
    checked: "2026-10",
    why: "India's only officially recognised academy for young scientists, and its eligibility explicitly names MD in Medical Sciences alongside a PhD, which almost no Indian clinician realises. It is the closest thing this country has to a peer body for early-career researchers, and medical members are scarce enough that a clinician-scientist joining changes the composition of the room rather than adding to it. Being inside it is how you stop being the only person in your institution working on your question.",
    reqs: [
      "PhD in science or engineering, OR an MS/MD in medical sciences",
      "Under 40 on 31 December of the call year — women may seek relaxation to 41 with justification",
      "Indian citizen, living and working in India",
      "Currently holding an academic position, temporary or permanent"
    ],
    steps: [
      "Check the age line first, because it is hard and it arrives sooner than people plan for. If you are finishing an MD at 32, you have roughly eight cycles, not a career's worth.",
      "The application is judged on independent contribution, not on volume. One line of work you clearly own reads better than a list you were the fourth author on.",
      "Hold an academic position at the time of applying. A purely clinical post without an institutional academic role does not satisfy it.",
      "Look at the current membership before writing. Medical members are few, which is the argument for applying rather than against it, and it tells you which gap you would be filling."
    ],
    zeroCost: true, indiaSpecific: true, competitiveness: "high", workExp: 3
  },
  {
    id: "smart-india-hackathon",
    name: "Smart India Hackathon. The healthcare problem statements",
    org: "Ministry of Education Innovation Cell with AICTE",
    type: "skill", country: "India", city: "Nodal centres nationwide",
    fields: ["compbio", "systems", "pubhealth", "clinical"],
    stages: ["pre", "clin", "intern"], funding: "none",
    money: "Free to enter · prize money at the grand finale · travel to the nodal centre is usually supported",
    duration: "An internal round, then a 36-hour national finale",
    window: "College SPOC registration closes around end-July; internal hackathons follow, finale later in the year",
    deadlineMonths: [6, 7, 8, 9],
    url: "https://www.sih.gov.in/",
    why: "Ministries and public bodies publish real problem statements every year and several are health ones — screening, records, supply chains, accessibility. Medical students almost never enter because it is assumed to be for engineers, and that assumption is exactly the opening: a team of coders with no clinician is guessing at the problem, and you are the person who has watched it happen. You do not need to write code to be the most useful person on the team.",
    reqs: [
      "Enrolled student at a recognised institution — medical colleges qualify",
      "A team, and your college's SPOC registered on the portal",
      "Nothing else. No prior projects, no marks bar"
    ],
    steps: [
      "Find out who your college's SPOC is, or whether it has one. This is the whole gate: registration is done by the institution, not by you, and colleges without a SPOC simply do not appear. If yours has none, ask the Dean's office to nominate one. That conversation is the actual task.",
      "Read the health problem statements before forming a team, then recruit engineers to your problem rather than joining theirs as an afterthought.",
      "The internal college round comes first and is where most teams are actually chosen. Treat it as the real competition.",
      "Even losing produces something demonstrable in a weekend, which is more than most students have after a year of planning."
    ],
    zeroCost: true, indiaSpecific: true, competitiveness: "accessible", workExp: 0
  },
  {
    id: "ijms-wcmsr",
    name: "IJMS World Conference of Medical Student Research",
    org: "International Journal of Medical Students",
    type: "conference", country: "Global", city: "Online and hybrid",
    fields: ["clinical", "pubhealth", "global", "psych"],
    stages: ["pre", "clin", "intern"], funding: "none",
    money: "Low or no registration fee, and no flight. The online format is the point",
    duration: "2 days",
    window: "The 6th World Conference of Medical Student Research is online on 10–11 July 2027. Abstracts open on 15 March 2027 and close on 10 May 2027, US Eastern time",
    deadlineMonths: [3, 4, 5],
    url: "https://ijms.info/IJMS/Conference/welcome",
    checked: "2026-10",
    why: "A conference built specifically for medical students to present research to other medical students, run by a journal that exists for the same reason. Because it is online, it removes the two things that stop an Indian undergraduate presenting internationally — the airfare and the visa — and leaves only the abstract. For a first international presentation, this is the lowest-risk rung on the ladder, and the acceptance letter is real.",
    reqs: [
      "Current medical student, any year",
      "An abstract — a case series, an audit or an original study all qualify",
      "No institutional nomination needed"
    ],
    steps: [
      "Submit to their journal in the same cycle if the work is finished. The conference and the journal share an audience and a standard, and a presentation plus a publication from one project is the efficient version of this.",
      "Present the thing you actually did, including what went wrong. Student audiences ask better questions than senior ones because they are not being polite.",
      "Use this as the rehearsal before a physical international conference where a travel grant is at stake. The format is the same and the cost of a bad first outing is nothing."
    ],
    zeroCost: true, indiaSpecific: false, competitiveness: "accessible", workExp: 0,
    takes: ["abstract", "review"]
  },
  {
    id: "india-science-festival",
    name: "India Science Festival and the IISF science-communication events",
    org: "India Science Festival (IISER Pune) · IISF, Government of India",
    type: "conference", country: "India", city: "New Delhi (January 2027)",
    fields: ["global", "systems", "env", "compbio"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "none",
    money: "India Science Festival is free and open to all · IISF registration is nominal",
    duration: "2 days",
    window: "The next India Science Festival is on 16 and 17 January 2027 at IIT Delhi, 10 am to 6 pm, free with registration. IISF has run in October most years since 2015",
    deadlineMonths: [9, 10, 11, 12, 1],
    closes: "2027-01-17",
    url: "https://www.indiasciencefest.org/",
    why: "The two events where Indian science talks to the public rather than to itself, and where a doctor who can explain things is unusually valuable. If your anger is about misinformation, or you have ever tried to explain a diagnosis to a frightened family, science communication is a real career track with funding attached, and these are the two places in India where the people already doing it are all in one room. Free, so the only cost is the train.",
    reqs: [
      "None to attend. Speaking and exhibiting slots are applied for months ahead",
      "For IISF, participation often runs through institutional or Vijnana Bharati channels"
    ],
    steps: [
      "Go once as an attendee before trying to speak. Both festivals are unusually easy to attend and the format is not what most medical students expect.",
      "If you want a slot, watch the call in the autumn for the January festival — speaking applications close long before the event.",
      "Pair this with the science-writing work in the frontier list. A talk and a published piece are the two artefacts this field actually reads."
    ],
    zeroCost: true, indiaSpecific: true, competitiveness: "accessible", workExp: 0
  }
);

Object.assign(window.DB.impact, {
  "icmr-intl-fellowship": {
    t: 1,
    odds: "Twelve Young Scientist places a year, nationally",
    effort: "20 hrs, free to apply, plus securing the host",
    note: "Three thousand US dollars a month to spend up to six months in an overseas laboratory and return. Twelve places sounds impossible until you notice how few Indian clinicians know the scheme exists. The field is thinner than the number suggests."
  },
  "inyas": {
    t: 2,
    odds: "Small annual intake, and medical members are rare",
    effort: "15 hrs, free to apply",
    note: "The eligibility names MD in medical sciences and almost no Indian clinician knows it. A peer body of early-career scientists is the thing that stops you being the only person in your hospital working on your question, and the age ceiling of 40 arrives faster than an MD-then-research timeline expects."
  },
  "smart-india-hackathon": {
    t: 3,
    odds: "Accessible — the gate is your college registering, not your merit",
    effort: "A weekend, plus finding the SPOC",
    note: "Health problem statements published by actual ministries, entered almost entirely by engineering teams with no clinician. You are the missing person on that team and you do not need to code. Produces something demonstrable in a weekend."
  },
  "ijms-wcmsr": {
    t: 3,
    odds: "Genuinely accessible for a first international abstract",
    effort: "15 hrs including the abstract",
    note: "An international presentation with no airfare and no visa, built for medical students. The right rehearsal before a physical conference where a travel grant is at stake."
  },
  "india-science-festival": {
    t: 4,
    odds: "Open — attending needs nothing",
    effort: "A weekend and a train ticket",
    note: "Worth it if cheap, and it is: free entry. Useful specifically if science communication or misinformation is your anger; useless as a line on a CV, which is the honest framing."
  }
});

/* Added September 2026 from a lead the site's author heard about in person,
   then checked against the summit's own symposium page, 2026 guidelines PDF
   and ticket page. */
window.DB.research.push(
  {
    id: "gdhs-symposium",
    name: "Digital Health Scientific Symposium at the Global Digital Health Summit",
    org: "Global Digital Health Summit, with the Academy of Digital Health Sciences",
    type: "conference", country: "India", city: "New Delhi (2026: Bharat Mandapam)",
    fields: ["compbio", "systems", "pubhealth", "psych"],
    stages: ["clin", "intern", "grad", "pg"], funding: "partial",
    money: "Prizes of ₹50,000, ₹30,000 and ₹20,000 for the top three papers. Summit passes are priced for industry: the 2026 ticket page starts at ₹5,600 for a basic delegate pass and lists no student rate",
    duration: "Two days; the 2026 summit runs 20–21 November",
    window: "Abstract submissions for 2026 have closed. The call is posted on the summit's symposium page ahead of each November meeting",
    url: "https://www.globalsummit.health/scientific_symposium26",
    checked: "2026-10",
    why: "A digital-health research prize a medical student can realistically win without a lab. The symposium takes 300-word abstracts on primary or secondary data, policy analyses and evidence-based editorials, and the 2025 first prize went to a narrative review of mental health apps. Its scientific committee includes a professor of community medicine from AIIMS Bhopal and a former Additional Deputy Director General of Health Services, so a paper here is read by people who shape Indian digital health.",
    reqs: [
      "A 300-word abstract, emailed to the organisers",
      "Original research on primary or secondary data, a policy analysis, or an editorial that follows a research-backed approach",
      "Topics across AI in clinical care, generative AI, public health, mental health, diagnostics and responsible AI"
    ],
    steps: [
      "Start a narrative or systematic review now on one digital-health question you care about. It is the format that won in 2025 and it needs no patients or ethics approval.",
      "Check the symposium page through 2027 for the next call. It closes some weeks before the November meeting, so a finished draft by late summer is the safe plan.",
      "Before paying for a pass, write to the organisers and ask whether accepted presenters attend free or at a reduced rate. The ticket page does not say."
    ],
    noOpenCall: true,
    zeroCost: false, indiaSpecific: true, competitiveness: "medium", workExp: 0,
    takes: ["abstract", "review"]
  }
);

Object.assign(window.DB.impact, {
  "gdhs-symposium": { t: 3, odds: "Top three papers win; a review can place", effort: "A month on a review, then a 300-word abstract", note: "A narrative review won ₹50,000 in 2025. Digital health rewards secondary research, which is what a student can do." }
});
