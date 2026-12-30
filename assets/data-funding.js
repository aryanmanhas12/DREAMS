/* Meridian — Scholarships and fellowships an Indian medical student or graduate can actually hold.
   Ordered roughly by how much money moves and how many people miss them. */

window.DB = window.DB || {};

window.DB.funding = [
  /* ─────────────────── GOVERNMENT-TO-GOVERNMENT, FULLY FUNDED ─────────────────── */
  {
    id: "chevening",
    name: "Chevening Scholarship",
    org: "UK Foreign, Commonwealth & Development Office",
    type: "scholarship", country: "UK", city: "Any UK university",
    fields: ["pubhealth", "global", "systems", "psych"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full tuition + monthly stipend + flights + arrival allowance. India is the largest Chevening cohort in the world.",
    duration: "1-year UK masters",
    window: "The 2027/28 round opened on 4 August and closed on 6 October 2026, 11:00 UTC, with no extensions. Expect the next round to open in early August 2027 and close in early October",
    deadlineMonths: [8, 9],
    url: "https://www.chevening.org/scholarships/",
    checked: "2026-09",
    why: "The largest fully-funded route from India to the UK. Roughly 8–10 % of Indian applicants are selected, which sounds brutal until you realise most applications are visibly rushed. The leadership and networking essays are where people lose, and they are the two you can actually prepare for.",
    reqs: [
      "Indian citizenship and intent to return to India for 2 years after the award",
      "Completed undergraduate degree — MBBS qualifies",
      "2,800 hours of work experience. Internship, paid research assistance, part-time and voluntary work all count",
      "Three UK master's course choices, and an unconditional offer from one by mid-July"
    ],
    steps: [
      "Count your 2,800 hours honestly and early. This is the criterion that silently disqualifies most medical applicants. Your MBBS internship year alone is usually enough.",
      "Four essays: leadership, networking, choice of course, career plan. Draft them in August, not September.",
      "Pick three DIFFERENT universities, not three courses at one. Selectors read the spread as judgement.",
      "Submit at least 48 hours before the deadline. The portal closes at 11:00 UTC — 4:30 pm IST — exactly, and has crashed under load in past years.",
      "Interviews at the British High Commission run Feb–Apr; results in June."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 2
  },
  {
    id: "commonwealth",
    name: "Commonwealth Scholarships — Master's and Shared Scholarship",
    org: "Commonwealth Scholarship Commission, UK",
    type: "scholarship", country: "UK", city: "Various",
    fields: ["pubhealth", "global", "systems", "infect", "repro"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full tuition, return airfare and a stipend of £1,712/month (£2,000 in London) at the CSC's current Master's rate, plus a study travel grant",
    duration: "1-year taught masters starting Sept/Oct 2027",
    window: "Both 2027/28 rounds have closed: Master's on 20 October 2026, and Shared on 10 December 2026 at 16:00 GMT. Master's applicants hear by July 2027, and universities put their Shared nominees to the CSC in March 2027",
    deadlineMonths: [9, 10, 11, 12],
    closes: "2026-12-10",
    url: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/",
    checked: "2026-12",
    why: "Explicitly designed for people from lower- and middle-income Commonwealth countries who cannot otherwise afford UK study, which means, unusually, that limited financial means is an advantage rather than something to hide. Health and wellbeing is one of its six named priority themes.",
    reqs: [
      "Indian citizenship, resident in India",
      "Upper second-class degree or equivalent — MBBS qualifies",
      "Must be unable to afford UK study without the award, and be prepared to say so",
      "You sign an undertaking to return home when the award ends, so there is no Graduate Route stay afterwards",
      "Shared Scholarships also need a separate admission to an approved course at the university"
    ],
    steps: [
      "Understand which of the two schemes you want. Master's Scholarships need a nomination from India's national nominating agency; for Shared Scholarships the UK university picks its candidates from CSC Central applications. The CSC takes no direct Master's applications at all.",
      "For the Master's route from India you must submit through TWO portals in the same cycle. The CSC's own system and the Ministry of Education's SAKSHAT portal. Completing only one disqualifies the application outright, and it is the most common way an otherwise strong Indian application is thrown out before anyone reads it.",
      "Check the Indian nominating body's internal deadline, not just the CSC one. National nominating bodies routinely close earlier than the CSC date, and the CSC deadline is the one every listicle quotes.",
      "For Shared Scholarships, check the approved-course list first. It changes yearly; universities bid for up to ten awards each and the CSC expects about 180 in total for 2027/28, so the list is only final once bids are decided in November.",
      "Nominators forward candidates to the CSC by December 2026 and results come by July 2027. Nomination is not selection; the CSC chooses from the nominated pool.",
      "The development-impact statement is the whole application. Write about a specific problem in a specific Indian district, not about India's health system in general.",
      "Apply to the UK course AND the scholarship in parallel. The course deadline is usually later — do not let it set your pace."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "fulbright",
    name: "Fulbright-Nehru Master's Fellowship",
    org: "United States-India Educational Foundation (USIEF)",
    type: "scholarship", country: "USA", city: "Various",
    fields: ["pubhealth", "global", "psych", "systems", "env"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full tuition + airfare + living stipend + health cover, for up to 2 years",
    duration: "1–2 year US masters",
    window: "Announced each February on usief.org.in. Recent master's rounds have closed between mid-May and 1 July, roughly 15 months before you would start",
    deadlineMonths: [2, 3, 4, 5, 6],
    url: "https://www.usief.org.in/fulbright-fellowships/",
    why: "The most prestigious India-to-US route there is, and USIEF does the university placement work for you. Public health is an explicitly eligible field. The three-year experience requirement means this is something you plan for during internship and junior residency, not something you apply to as a student.",
    reqs: [
      "Indian citizenship, resident in India",
      "Bachelor's equivalent with at least 55 % — MBBS qualifies",
      "THREE years of full-time paid professional experience relevant to the field, by the deadline",
      "Cannot hold or be studying for a US degree already"
    ],
    steps: [
      "Start counting the three years now, and ask USIEF whether your internship year counts. If it does, internship plus two years of clinical or research work gets you there, which means applying in your third post-MBBS year.",
      "The application closes in May for a course starting 16 months later. This is the longest lead time of any scholarship here.",
      "USIEF places you; you list preferences but do not need an offer in hand first. That removes the usual chicken-and-egg problem.",
      "Fulbright-Nehru Doctoral Research Fellowships are a separate scheme for people already registered for a PhD in India who want a year in a US lab."
    ],
    indiaSpecific: true, competitiveness: "high", workExp: 3
  },
  {
    id: "daad-epos",
    name: "DAAD EPOS — Development-Related Postgraduate Courses",
    org: "German Academic Exchange Service",
    type: "scholarship", country: "Germany", city: "Various",
    fields: ["global", "pubhealth", "systems", "env"],
    stages: ["grad", "pg"], funding: "full",
    money: "€992/month, plus a travel allowance and health, accident and liability insurance; a German course before the start where the programme includes one",
    duration: "12–24 months",
    window: "Each course sets its own date. For 2027 starts most closed between 1 October and 15 December 2026, so check the list for a late course before you give up on this cycle",
    deadlineMonths: [8, 9, 10, 11, 12],
    closes: "2026-12-15",
    url: "https://www.daad.in/en/find-funding/scholarship-database/",
    checked: "2026-09",
    why: "Most German public universities charge no tuition, and EPOS pays a monthly stipend on top. It funds a fixed list of mostly English-taught masters, including Heidelberg's International Health and several health-systems programmes, and is aimed squarely at professionals from developing countries, which puts Indian doctors right in the target group. A few listed courses do charge fees, Heidelberg's among them, so ask each course how it treats EPOS scholars.",
    reqs: [
      "Bachelor's or MBBS with above-average marks",
      "TWO years of relevant professional experience after the degree — non-negotiable for EPOS",
      "Degree no more than six years old at the time you apply (October 2026 for this cycle)",
      "English proficiency; German not required for the degree itself"
    ],
    steps: [
      "Go to the DAAD scholarship database and filter by 'Development-Related Postgraduate Courses'. Only courses on that list are funded.",
      "The course reads your admission and scholarship application together and nominates candidates to DAAD. You may apply to up to three EPOS courses, and the ranking must be the same on every form.",
      "The two-year experience rule is checked strictly. Plan for this at two to three years post-MBBS.",
      "DAAD also runs research grants for PhD candidates and short-term stays — those have no experience requirement and are worth checking separately."
    ],
    indiaSpecific: false, competitiveness: "medium", workExp: 2
  },
  {
    id: "erasmus-mundus",
    name: "Erasmus Mundus Joint Masters Scholarship",
    org: "European Commission / EACEA",
    type: "scholarship", country: "Europe", city: "Multi-country",
    fields: ["pubhealth", "global", "neuro", "compbio", "biochem", "env", "infect"],
    stages: ["grad", "pg"], funding: "full",
    money: "No tuition or other participation costs, insurance included, and €1,400 a month for the whole programme, which has to cover travel, visa, installation and living costs",
    duration: "1–2 years, studied across 2–3 European countries",
    window: "Most consortia open Oct–Nov and close Dec–Jan",
    deadlineMonths: [10, 11, 12, 1, 2],
    url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
    checked: "2026-11",
    why: "The most under-applied major scholarship available to Indians, and the €1,400 monthly allowance is genuinely more than you need in most of Europe. There are over 200 funded joint masters covering neuroscience, public health, epidemiology, biomedical engineering and global health, and most Indian students have never opened the catalogue.",
    reqs: [
      "Any bachelor's or MBBS",
      "No work experience required for most programmes",
      "No EU limit on how many programmes you apply to: the old cap of three was dropped after 2019. A consortium can still set its own rules, so read each one's page",
      "English proficiency per consortium"
    ],
    steps: [
      "Open the official EACEA catalogue and filter by field. Spend an evening on it; this is the single highest-value hour in this whole guide.",
      "Programmes worth knowing for a medic: Europubhealth+, IMSOGLO (global one health), Neurasmus (neuroscience), and several infectious-disease and bioinformatics consortia.",
      "One application per consortium covers admission and the scholarship together.",
      "Check that the intake you are applying to actually has a scholarship round. A consortium's EU funding runs in multi-year editions, and some intakes admit on a self-funded basis only. The course page stays up either way, so it is entirely possible to write a full application for a year in which there is no money to win.",
      "Choose by fit rather than prestige. There is no cap on applications now, but each consortium reads for a specific profile, and EACEA itself asks applicants to choose carefully against each programme's selection criteria."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "gates-cambridge",
    name: "Gates Cambridge Scholarship",
    org: "Bill & Melinda Gates Foundation / University of Cambridge",
    type: "scholarship", country: "UK", city: "Cambridge",
    fields: ["pubhealth", "global", "neuro", "genomics", "compbio"],
    stages: ["grad", "pg"], funding: "full",
    money: "The University fee, a maintenance allowance of £23,152 a year at the 2026-27 rate, visa and health-surcharge costs, £750 to £5,000 for conferences and courses, and a child allowance of up to £12,793 for one child or £18,244 for two or more. Nothing for a partner",
    duration: "Full length of an MPhil or PhD",
    window: "Entry 2027/28. The funding deadline is your course's, so check the course directory: the 8 December 2026 deadline has passed, and courses with the Wednesday 6 January 2027 deadline (11:59pm UK time) are still open. Everyone hears by 8 March whether they go forward; panels meet on 22–23 March and offers go out by early April 2027",
    deadlineMonths: [9, 10, 11, 12, 1],
    url: "https://www.gatescambridge.org/apply/how-to-apply/",
    checked: "2026-11",
    why: "Around 75 scholars a year worldwide, selected on academic excellence, leadership potential, and — unusually explicit — commitment to improving the lives of others. A medical graduate working on health equity is exactly the profile it was written for.",
    reqs: [
      "Citizen of any country outside the UK",
      "Applying for a PhD, MPhil, MLitt or one-year postgraduate course at Cambridge",
      "One application form covers both the course and the scholarship"
    ],
    steps: [
      "Apply by the Course Funding Deadline shown on your course's page in the University Course Directory. It is either 8 December or 6 January, and it can be earlier than the course's own admission deadline.",
      "Tick the Gates Cambridge funding box on the Cambridge Graduate Application. There is no separate form.",
      "The 'commitment to improving the lives of others' section is scored. Write about what you have actually done, at whatever scale you did it.",
      "Shortlisted candidates in the international round face panels on 22 and 23 March 2027. The late-January panels are for the separate round for US citizens living in the US."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "rhodes-india",
    name: "Rhodes Scholarship — India",
    org: "Rhodes Trust, University of Oxford",
    type: "scholarship", country: "UK", city: "Oxford",
    fields: ["pubhealth", "global", "psych", "systems"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full Oxford fees + £19,000+ annual stipend + flights, for 2–3 years",
    duration: "2–3 years at Oxford",
    window: "India round opened 1 June and closed 23 July, 23:59 IST — 53 days, and the earliest major deadline of the year",
    deadlineMonths: [6, 7],
    url: "https://www.rhodeshouse.ox.ac.uk/scholarships/",
    why: "Five or six Indians a year. The bar is not just marks. It is a demonstrated record of using energy on behalf of other people. Medical students who have organised, built or campaigned for something are structurally well placed here; medical students with only a transcript are not.",
    reqs: [
      "Indian citizen or resident, aged 19–25 (some flexibility for MBBS holders)",
      "Completed or completing an undergraduate degree with strong academic standing",
      "Deadline is in July — a full year before you would go up"
    ],
    steps: [
      "Note the age limit carefully; MBBS graduates often sit right at the boundary, and there is a specific allowance for longer degrees.",
      "Six to eight referees are required. Line them up in May, not July.",
      "Rhodes reads for 'energy to use one's talents to the full' — write your leadership and service record concretely, with numbers.",
      "Interviews happen in India in the autumn."
    ],
    indiaSpecific: true, competitiveness: "high", workExp: 0
  },
  {
    id: "clarendon",
    name: "Clarendon Fund Scholarship",
    org: "University of Oxford",
    type: "scholarship", country: "UK", city: "Oxford",
    fields: ["pubhealth", "neuro", "genomics", "global", "compbio"],
    stages: ["grad", "pg"], funding: "full",
    money: "Course fees in full and a grant for living costs for as long as you pay fees. Over 200 new scholarships a year, with no restriction on nationality or subject",
    duration: "Full length of the course",
    window: "Considered automatically when you apply for your Oxford course by its December or January deadline; there is no separate form. The December deadlines (1 December 2026 for many science courses) have passed, and courses with a January 2027 deadline are still open",
    deadlineMonths: [10, 11, 12, 1],
    url: "https://www.ox.ac.uk/clarendon",
    checked: "2026-12",
    why: "About 200 awards a year across every Oxford department, and there is no separate application. You are automatically considered when you apply to Oxford by the relevant deadline. It is the single least-effort major scholarship in existence, and people still miss it by applying late.",
    reqs: [
      "Applying for a new full-time or part-time Oxford master's or DPhil; no restriction on nationality, residence or subject",
      "Awarded purely on academic merit and potential",
      "No separate form, but you MUST apply by your course's December or January deadline; a later deadline is not considered"
    ],
    steps: [
      "Apply by your course's December or January deadline, whichever applies to it.",
      "That is genuinely the whole mechanism. There is no Clarendon essay.",
      "Combine with the Oxford-India (Reliance / Weidenfeld-Hoffmann) schemes, which do have their own forms."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "felix",
    name: "Felix Scholarship",
    org: "Oxford, Reading, SOAS",
    type: "scholarship", country: "UK", city: "Various",
    fields: ["pubhealth", "global", "systems", "env"],
    stages: ["grad", "pg"], funding: "full",
    money: "100% of course fees, a living-costs grant of about £19,500 a year and one return flight from India",
    duration: "Full length of the course",
    window: "Considered with your course application: apply by your course's December or January deadline. The 1 December 2026 deadlines for many Oxford science courses have passed; courses with a January 2027 deadline are still open. Decisions by the end of May",
    deadlineMonths: [11, 12, 1],
    url: "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/fees-funding-and-scholarship-search/felix-scholarships",
    checked: "2026-10",
    why: "Reserved for Indian nationals specifically, with a stated preference for candidates from financially disadvantaged backgrounds who intend to return to India. Far fewer applicants than Chevening, comparable money.",
    reqs: [
      "Indian citizen, resident in India, first degree from an Indian university",
      "A first-class degree or equivalent",
      "Must not already hold a degree from a university outside India",
      "Commitment to return to India after the course"
    ],
    steps: [
      "Apply to the university course first; Felix is then applied for through that institution.",
      "The 'financially disadvantaged' criterion is real and assessed — do not inflate your circumstances, and do not hide them either.",
      "It runs at three universities and no others: Oxford, Reading and SOAS. Cambridge and LSHTM are not Felix partners, whatever the aggregator listicles say, so a public-health plan built around Felix has to be built around one of those three."
    ],
    indiaSpecific: true, competitiveness: "high", workExp: 0
  },

  /* ─────────────────── INDIAN FOUNDATIONS AND TRUSTS ─────────────────── */
  {
    id: "jn-tata",
    name: "J.N. Tata Endowment for Higher Education",
    org: "Tata Trusts",
    type: "scholarship", country: "Any", city: "Any",
    fields: ["pubhealth", "neuro", "biochem", "genomics", "compbio", "global"],
    stages: ["grad", "pg"], funding: "partial",
    money: "A repayable loan scholarship for study abroad, plus a criteria-based travel grant and gift award from the Tata Trusts for selected scholars. Check the amount and repayment terms in the current call",
    duration: "One-time award for a postgraduate degree, PhD or postdoc abroad",
    window: "The last round closed on 15 March 2026 and no date was posted for the next one on 29 December 2026. It usually opens in December or January and closes in mid-March",
    deadlineMonths: [1, 2, 3],
    url: "https://jntataendowment.org/loan-scholarship-process/",
    why: "Over a century old, open to every discipline including medicine, and merit-based. A loan scholarship is still a loan, but as a way to bridge a funding gap for a degree abroad it is among the cheapest and most respected in India.",
    reqs: [
      "Indian citizen with a first degree",
      "Applying for full-time postgraduate, PhD or postdoctoral study abroad, in any discipline",
      "Selection by interview in Mumbai or by video"
    ],
    steps: [
      "Apply between December and mid-March; the online form is straightforward but the interview is substantive.",
      "Guides disagree on whether you need an admission offer when you apply. Read the current call; if an offer is not required, apply early as a safety net.",
      "Selected scholars who accept the loan can also receive a travel grant and gift award from the Tata Trusts."
    ],
    indiaSpecific: true, competitiveness: "medium", workExp: 0
  },
  {
    id: "kc-mahindra",
    name: "K.C. Mahindra Scholarship for Post-Graduate Studies Abroad",
    org: "K.C. Mahindra Education Trust",
    type: "scholarship", country: "Any", city: "Any",
    fields: ["pubhealth", "systems", "global", "compbio", "biochem"],
    stages: ["grad", "pg"], funding: "partial",
    money: "Interest-free loan scholarship: up to ₹10 lakh for the top three K.C. Mahindra Fellows, up to ₹5 lakh for other awardees",
    duration: "One-time postgraduate award",
    window: "The 2026 round closed on 30 April 2026 at 6 pm. Expect the next to open early in 2027 and close around the end of April. From 2026 the trust also funds postgraduate study in India",
    deadlineMonths: [1, 2, 3, 4],
    url: "https://www.kcmet.org/",
    checked: "2026-10",
    why: "Open to all disciplines including medicine, unlike Inlaks. The repayment terms are generous and it stacks freely with partial university scholarships. Most winners use it to close the last ₹5–10 lakh of a gap.",
    reqs: ["Indian citizen, graduate of an Indian university", "Confirmed admission to a foreign postgraduate programme", "Interview round in Mumbai"],
    steps: [
      "Have your admission letter ready — unlike J.N. Tata, this one wants confirmation.",
      "Apply in the January–April window for an August–September start.",
      "Be specific about how you will use the degree in India. The trust cares about return."
    ],
    indiaSpecific: true, competitiveness: "medium", workExp: 0
  },
  {
    id: "inlaks",
    name: "Inlaks Shivdasani Foundation Scholarship",
    org: "Inlaks Shivdasani Foundation",
    type: "scholarship", country: "Any", city: "Any",
    fields: ["psych", "pubhealth", "global"],
    stages: ["grad", "pg"], funding: "full",
    money: "Up to USD 100,000 — one of the most generous Indian awards in existence",
    duration: "Full masters or specialised training",
    window: "Opens ~Jan · closes end-March",
    deadlineMonths: [1, 2, 3],
    url: "https://inlaksfoundation.org/opportunities/scholarship/",
    why: "Enormous money, but read the exclusions before you invest time: medicine, engineering, computer science, MBA and management are all excluded. It remains open for psychology, public health as a social science, and pure sciences, which is exactly the boundary a medic pivoting into behavioural or population science is standing on.",
    reqs: [
      "Indian citizen resident in India, under 30",
      "First-class degree from a recognised Indian university",
      "Confirmed admission required before applying",
      "EXCLUDED fields: medicine (including MPH taken as a clinical qualification), engineering, computer science, business"
    ],
    steps: [
      "Check the current exclusion list on the Inlaks site before doing anything else. The boundary between an excluded 'medicine' course and an eligible social-science course is where applications live or die.",
      "You need an admission offer in hand by the March deadline.",
      "Frame a public health or psychology application in social-science terms, honestly, if that is what the course actually is."
    ],
    indiaSpecific: true, competitiveness: "high", workExp: 0
  },
  {
    id: "narotam",
    name: "Narotam Sekhsaria Scholarship",
    org: "Narotam Sekhsaria Foundation",
    type: "scholarship", country: "Any", city: "Any",
    fields: ["pubhealth", "global", "neuro", "biochem", "psych"],
    stages: ["intern", "grad", "pg"], funding: "partial",
    money: "Interest-free loan; repayment starts one year after the course ends. ₹500 application fee, non-refundable. The application page does not state the amount, so ask before you budget around it",
    duration: "Postgraduate study in India or abroad, any discipline",
    window: "Opens on 4 January and closes on 15 March 2027, for courses starting from fall 2027. Interviews run between April and June, and scholars attend an orientation in Mumbai in July",
    deadlineMonths: [1, 2, 3],
    closes: "2027-03-15",
    url: "https://pg.nsfoundation.co.in/application-process/",
    why: "An interest-free loan scholarship open to Indians in any discipline, medicine included, for postgraduate study in India or abroad. Selection ends in an interview rather than resting on marks alone, which favours people with an actual story.",
    reqs: [
      "Indian national living in India",
      "Under 30 on 31 January 2027",
      "A degree, or in the final year of one",
      "Postgraduate study in India or abroad starting from fall 2027"
    ],
    steps: [
      "Apply between 4 January and 15 March 2027. The first stage asks for no documents, so there is no reason to leave it to the last week.",
      "The interview panel probes whether you have thought your plan through. Come with specifics.",
      "Ask the foundation how the loan combines with partial university funding before you rely on both."
    ],
    indiaSpecific: true, competitiveness: "medium", workExp: 0
  },
  {
    id: "aga-khan",
    name: "Aga Khan Foundation International Scholarship Programme",
    org: "Aga Khan Foundation",
    type: "scholarship", country: "Any", city: "Any",
    fields: ["pubhealth", "global", "systems", "repro"],
    stages: ["grad", "pg"], funding: "partial",
    money: "Half grant and half loan, sized to your need as a last resort; the loan half is repaid with a service charge, starting six months after you finish",
    duration: "A whole master's, or the first two years of a PhD",
    window: "The 2026-27 cycle has closed and the next opens in early 2027; past rounds closed around 31 March. Applications go through the AKF contact in India",
    deadlineMonths: [2, 3],
    url: "https://the.akdn/en/international-scholarships",
    checked: "2026-12",
    why: "Explicitly prioritises applicants with a track record of community service and financial need, and health is a core AKF sector. Far fewer Indian applicants than the government schemes.",
    reqs: ["From a country where AKF operates — India qualifies", "Entering the first year of a postgraduate programme; anyone already enrolled is not eligible", "Must show financial need and have tried other sources first"],
    steps: [
      "Applications are made to the AKF office in India, not centrally.",
      "You must show you have applied elsewhere too. This is a gap-filler by design.",
      "Community service history is weighted heavily. Document your outreach work properly."
    ],
    indiaSpecific: false, competitiveness: "medium", workExp: 0
  },

  /* ─────────────────── OTHER NATIONAL GOVERNMENTS ─────────────────── */
  {
    id: "eiffel",
    name: "Eiffel Excellence Scholarship",
    org: "French Ministry for Europe and Foreign Affairs",
    type: "scholarship", country: "France", city: "Various",
    fields: ["pubhealth", "biochem", "neuro", "global", "compbio"],
    stages: ["grad", "pg"], funding: "full",
    money: "€1,181/month + return airfare + health cover + cultural allowance",
    duration: "12–36 months",
    window: "Institutions nominate: you apply to a French university, which puts you forward. The 2027 call opened in October 2026; Campus France must receive applications by 6 January 2027, so each university's own deadline falls earlier. Results from 12 April 2027. Master's applicants up to 29, PhD up to 35",
    deadlineMonths: [10, 11, 12],
    url: "https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program",
    checked: "2026-10",
    why: "You cannot apply directly. The French university nominates you. That sounds like a barrier and is actually an advantage: it means the number of competitors is capped by how many each institution puts forward, and simply asking the admissions office whether they will nominate you puts you ahead of everyone who did not ask.",
    reqs: ["Non-French citizen, up to 29 at masters level and up to 35 at PhD level (Campus France, 2026 session)", "Applying to a French institution", "Must be nominated by the institution; apply to them first"],
    steps: [
      "Apply to the French masters programme by October at the latest, and email the international office asking to be considered for Eiffel nomination. Say the word 'Eiffel'.",
      "The institution's internal deadline is what matters to you; the ministry's deadline is theirs.",
      "France has excellent, cheap, English-taught public health and biology masters — Sorbonne, Paris-Saclay, Institut Pasteur's programmes.",
      "Budget for tuition separately, because Eiffel pays an allowance and travel, not fees. A non-EU master's student at a French public university pays the differentiated rate, €3,941 a year in 2025/26, against €254 for EU students. From the 2026/27 intake France is directing universities to charge it, and fee exemptions are capped at 30% of non-EU students, falling to 25% then 20%. Ask the university directly whether you would be exempt."
    ],
    indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "charpak",
    name: "France Excellence Charpak Scholarship: Summer Training (once Charpak Lab), Exchange and Master",
    org: "French Embassy in India / Campus France",
    type: "scholarship", country: "France", city: "Various",
    fields: ["biochem", "neuro", "genomics", "pubhealth", "compbio"],
    stages: ["pre", "clin", "intern", "grad"], funding: "partial",
    money: "Summer Training: €700 a month for up to two months, the student visa fee and the Campus France fee waived. Travel, insurance and housing are not covered",
    duration: "Summer Training: 1 to 2 months between May and August · Exchange: 1 semester · Master: 1 to 2 years",
    window: "The 2026 Summer Training call is over, and the page showed no 2027 call on 29 December 2026. Earlier ones ran from about November to late January or February, so look every week in January",
    deadlineMonths: [1, 2],
    url: "https://www.inde.campusfrance.org/france-excellence-charpak-scholarship-program",
    checked: "2026-10",
    why: "Summer Training (Charpak Lab until 2025) is one of the few funded research internships open to a student still enrolled in India. One or two months in a French laboratory, paid, during a summer break, is one of the most efficient credential-builders available to an Indian medico, provided you secure the host lab yourself.",
    reqs: [
      "Summer Training: an Indian national living in India, 30 or under, enrolled at bachelor's or master's level in an Indian institution. The eligibility list sets no subject rule, but the overview names engineering, science, management and humanities, so confirm MBBS with scholarship.france@institutfrancaisindia.in before you chase a lab",
      "An invitation letter from a French laboratory or institution, which you arrange yourself, and a no-objection certificate from your Indian college",
      "No CGPA cut-off and no French requirement; French is an asset"
    ],
    steps: [
      "For Summer Training, the invitation letter is the whole game. Email French PIs from October, with a specific question about their work; it must state the exact dates.",
      "Ask your college for the no-objection certificate early, in the Institut Français format, because colleges are slow to sign.",
      "Apply through the Institut Français en Inde scholarship portal, not the general Campus France site.",
      "The Master track is for full degrees and has a separate, later cycle."
    ],
    indiaSpecific: true, competitiveness: "medium", workExp: 0
  },
  {
    id: "swiss-excellence",
    name: "Swiss Government Excellence Scholarship",
    org: "Swiss Confederation",
    type: "scholarship", country: "Switzerland", city: "Various",
    fields: ["neuro", "biochem", "genomics", "compbio", "pubhealth"],
    stages: ["grad", "pg"], funding: "full",
    money: "CHF 1,920/month for research fellows, plus housing allowance, insurance and fee waiver",
    duration: "12 months research · full PhD in some cases",
    window: "The 2027–28 round has closed: India's deadline was 10 November 2026, through the Embassy in New Delhi. Bern says the 2028–29 scholarships will be advertised from August 2027",
    deadlineMonths: [8, 9, 10, 11],
    url: "https://www.sbfi.admin.ch/en/swiss-government-excellence-scholarships",
    checked: "2026-10",
    why: "Switzerland pays doctoral researchers more than almost anywhere, and this is one of the few government schemes whose own target-group wording names you: SERI describes the research fellowship as for early-career researchers \"including young medical doctors\". Nothing proceeds without a Swiss supervisor, which is the real gate.",
    reqs: ["Master's degree or equivalent completed by 31 July 2027 (ETH Zurich: 30 June 2027); SERI names young medical doctors in the target group", "Born after 31 December 1991", "A Swiss supervisor who has agreed in writing to host you; applications without one are not considered"],
    steps: [
      "Secure the Swiss supervisor's letter of support first — nothing proceeds without it. Start emailing in June.",
      "Applications go through the Swiss Embassy in New Delhi, and the deadline is country-specific rather than global — India's recent cycle opened in early August and closed on 10 November. Do not trust a date quoted for another country, and do not trust a September date you saw repeated on aggregator sites; check the India page each year.",
      "The research-fellowship route is open to medical graduates; the PhD route usually expects a masters."
    ],
    indiaSpecific: true, competitiveness: "medium", workExp: 0
  },
  {
    /* CORRECTED September 2026, and the error was the dangerous kind. This
       entry used to send Indian students to the standard Australia Awards
       round (Feb to April, through OASIS) with "Indian citizen, resident in
       India" as its eligibility line, graded tier 2. That round is NOT open to
       Indians. The South Asia & Mongolia administrator's own scholarships page
       says it is "open to suitably qualified nationals of Bangladesh, Bhutan,
       Maldives, Nepal, Pakistan, Sri Lanka and Mongolia", and India is not in
       that list, although it sits in the site's country selector, which is how
       aggregators keep getting it wrong. What India does have is a SEPARATE,
       India-specific Masters programme, and at the time of checking its page
       said applications were closed with no reopening date. So this entry now
       describes that programme, carries no deadline months, and says so. */
    id: "australia-awards",
    name: "Australia Awards Scholarship for India (Masters)",
    org: "Australian Government, DFAT · Australia Awards South Asia & Mongolia",
    type: "scholarship", country: "Australia", city: "Various",
    fields: ["pubhealth", "global", "systems"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full tuition, return airfares, a contribution to living expenses and medical insurance",
    duration: "Masters (coursework)",
    window: "Closed at last check, with no reopening date announced; the India page says future rounds will be posted there",
    url: "https://australiaawardsindia.org/opportunities/",
    checked: "2026-10",
    why: "Watch this one rather than plan around it. Australia runs a Masters scholarship specifically for India, created under its India Economic Strategy to 2035 and framed around future business and community leaders. It is NOT the standard Australia Awards round that aggregators list for Indian applicants: that round covers Bangladesh, Bhutan, Maldives, Nepal, Pakistan, Sri Lanka and Mongolia, and India is excluded from it.",
    reqs: [
      "Indian national, for the India-specific programme only",
      "The standard Feb–April Australia Awards round does NOT accept Indian applicants, whatever an aggregator says",
      "Exact criteria are published with each India round; none is open at present"
    ],
    steps: [
      "Bookmark the India opportunities page and check it when you plan the year; that is where a new round will appear.",
      "Do not apply through the general OASIS round. An Indian application there is ineligible on nationality before anyone reads it.",
      "Meanwhile the fundable Australian routes are university-level: the Research Training Program for a PhD, and each university's own international awards."
    ],
    noOpenCall: true,
    indiaSpecific: true, competitiveness: "high", workExp: 2
  },
  {
    id: "maitri-phd",
    name: "Maitri Scholarships: PhD in Australia for Indian scholars",
    org: "Australian Government, Centre for Australia-India Relations (DFAT)",
    type: "scholarship", country: "Australia", city: "Nominating university",
    fields: ["pubhealth", "genomics", "biochem", "neuro", "compbio"],
    stages: ["grad", "pg"], funding: "full",
    money: "A government grant to your Australian university to fund your PhD; the amounts are set in each round's grant guidelines",
    duration: "Up to 4 years",
    window: "Universities apply, not students. The 2025-26 round opened in late 2025 and has closed; a 2026-27 round had not been published at last check",
    deadlineMonths: [],
    noOpenCall: true,
    url: "https://www.grants.gov.au/Fo/Show?FoUuid=a48c97d8-cdcf-41ce-a65c-55a3f90561d7",
    checked: "2026-10",
    why: "The one Australian government PhD award built specifically for Indian scholars. The 2025-26 round named health among its priority fields, alongside agribusiness, clean energy and technology, and the round before that listed life sciences and medical technology. You cannot apply directly: an Australian university applies and nominates you, which means the route runs through a supervisor who wants you. Many listings describe Maitri only as a manufacturing, critical-minerals and clean-energy award, which is how a health applicant misses it.",
    reqs: [
      "An Indian citizen, not an Australian citizen or permanent resident",
      "An eligible PhD application at the nominating Australian university, in a field on that round's priority list",
      "Nomination by the university; the Centre for Australia-India Relations makes the final selection"
    ],
    steps: [
      "Find the supervisor first, exactly as for any Australian PhD, and ask outright whether the university will nominate you for Maitri in the next round.",
      "Frame the project in the round's own words. Health was a named field in 2025-26; say how your project serves it.",
      "Apply for the university's own research scholarship in parallel. Maitri is a second chance at funding, not a replacement for the normal round.",
      "Watch GrantConnect for the next Maitri round. Past rounds were forecast for release between July and December."
    ],
    indiaSpecific: true, competitiveness: "high", workExp: 0
  },
  {
    id: "mext",
    name: "MEXT Japanese Government Scholarship",
    org: "Ministry of Education, Japan / Embassy of Japan in India",
    type: "scholarship", country: "Japan", city: "Various",
    fields: ["neuro", "genomics", "biochem", "onco", "compbio"],
    stages: ["grad", "pg"], funding: "full",
    money: "No tuition + ¥144,000–148,000/month + return airfare + 6-month Japanese course",
    duration: "2-year masters or 3–4 year PhD, plus language prep",
    window: "Embassy recommendation opens Apr–May",
    deadlineMonths: [4, 5, 6],
    url: "https://www.studyinjapan.go.jp/en/planning/scholarship/",
    why: "Total coverage, a language year included, and dramatically less competition than Anglophone destinations. Japanese neuroscience, genomics and cancer biology are world-leading, and Japan is actively trying to attract foreign researchers.",
    reqs: ["Under 35", "Bachelor's or MBBS", "No Japanese needed at application", "Written exam plus interview in India"],
    steps: [
      "Use the Embassy Recommendation route via the Embassy of Japan in New Delhi — better odds than applying through a university.",
      "The written exam covers English and your subject; past papers are published online.",
      "Contact a prospective supervisor before the interview and mention them. It materially strengthens the case.",
      "Applications open around April for enrolment 16 months later."
    ],
    indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "stipendium-hungaricum",
    name: "Stipendium Hungaricum",
    org: "Government of Hungary / Tempus Public Foundation",
    type: "scholarship", country: "Hungary", city: "Various",
    fields: ["clinical", "biochem", "pubhealth", "neuro"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full tuition + dormitory or housing allowance + monthly stipend + health insurance",
    duration: "Full degree",
    window: "Open for 2027/28. The deadline was moved to 1 February 2027 at 2 pm Hungarian time. The scheme's main website is down until 4 January 2027, but the application site works",
    deadlineMonths: [11, 12, 1, 2],
    closes: "2027-02-01",
    url: "https://apply.stipendiumhungaricum.hu/",
    why: "India sends students through its own nominating body, the University Grants Commission, and Hungarian medical universities teach in English and are recognised internationally. For the money involved, this is the least-known major scholarship on this list.",
    reqs: [
      "Indian citizen",
      "Nominated by the University Grants Commission (UGC), India's sending partner for this scheme",
      "Nearly 900 English-taught programmes to choose from"
    ],
    steps: [
      "Apply on the Stipendium Hungaricum portal AND send the UGC its copy. Both are required. Last year the UGC took hard copies until a week after the online deadline; watch ugc.gov.in for this year's notice.",
      "Choose two programmes, ranked. Pick institutions, not just cities.",
      "Submit a week early. The portal gets slow in the final days."
    ],
    indiaSpecific: true, competitiveness: "medium", workExp: 0
  },
  {
    id: "open-doors-russia",
    name: "Open Doors Russian Scholarship Project",
    org: "Global Universities Association, Russia",
    type: "scholarship", country: "Russia", city: "Various",
    fields: ["clinical", "biochem", "neuro", "pubhealth", "compbio"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full tuition waiver at leading Russian universities; stipend at many",
    duration: "Full masters or PhD",
    window: "Registration for 2027 entry closed on 1 November 2026. Registered participants can revoke and edit a portfolio until 6 November; the first stage runs to 13 November and the online second stage from 13 November to 21 December 2026. Registration for 2028 entry opens on the site in late summer",
    deadlineMonths: [8, 9, 10],
    url: "https://od.globaluni.ru/",
    checked: "2026-10",
    why: "Won by examination rather than by essays and references, which suits people whose paper credentials do not yet match their ability. Free to enter, and the medical and biological sciences tracks include public health.",
    reqs: ["International applicant", "Compete in an online olympiad in your subject track", "No application fee"],
    steps: [
      "Register on od.globaluni.ru before 1 November and complete the first-stage portfolio by 13 November.",
      "If you pass, book a slot for the second stage: 180 minutes of proctored online tasks between 13 November and 21 December.",
      "Winners choose from a list of participating Russian universities.",
      "Verify degree recognition in India via the NMC before committing to a clinical programme."
    ],
    indiaSpecific: false, competitiveness: "accessible", workExp: 0
  },
  {
    id: "csc-gks-taiwan",
    name: "China CSC · Korea GKS · Taiwan MOE Scholarships",
    org: "Governments of China, South Korea and Taiwan",
    type: "scholarship", country: "Asia", city: "Various",
    fields: ["biochem", "genomics", "neuro", "pubhealth", "onco"],
    stages: ["grad", "pg"], funding: "full",
    money: "Full tuition + monthly stipend + accommodation + insurance across all three",
    duration: "2-year masters or 3–4 year PhD",
    window: "CSC Dec–Apr · GKS Feb–Mar (embassy track) · Taiwan MOE Feb–Mar",
    deadlineMonths: [12, 1, 2, 3, 4],
    url: "https://www.campuschina.org/",
    why: "East Asian governments are spending heavily to attract international researchers and the competition from India is far lighter than for Western destinations. Korean and Taiwanese biomedical research is excellent, English-taught at postgraduate level, and the stipends comfortably cover living costs.",
    reqs: ["Under 35 for masters, under 40 for PhD in most schemes", "Bachelor's or MBBS", "Language study is funded where required"],
    steps: [
      "For GKS Korea, the embassy track in New Delhi generally has better odds than the university track.",
      "For China CSC, secure a pre-admission letter from the host university first. It transforms the application.",
      "Taiwan MOE applications go through the Taipei Economic and Cultural Center in Delhi or Chennai.",
      "Confirm how the qualification will be recognised in India before committing, particularly for clinical degrees."
    ],
    indiaSpecific: false, competitiveness: "accessible", workExp: 0
  },
  {
    /* CORRECTED September 2026. This entry led with the Swedish Institute
       Scholarship for Global Professionals and walked Indian students through
       its two-deadline application. SI's own page limits it to citizens of "one
       of the 34 eligible countries", and India is not among them: Bangladesh is
       the only South Asian country on the list. An Indian application is out on
       nationality before anyone reads it. The routes below are the ones SI's
       exclusion does NOT touch: university scholarships that ask only that you
       be a non-EU fee payer, verified on each university's page. */
    id: "nordic-govt",
    name: "Sweden: Karolinska and Lund tuition scholarships (not the Swedish Institute)",
    org: "Karolinska Institutet · Lund University",
    type: "scholarship", country: "Nordics", city: "Stockholm · Lund",
    fields: ["pubhealth", "global", "neuro", "env", "compbio"],
    stages: ["grad", "pg"], funding: "partial",
    money: "Tuition only, up to 100%. Living costs, housing and travel are yours, and the Swedish Migration Agency requires proof you can cover them",
    duration: "1–2 year masters",
    window: "Apply to the programme through universityadmissions.se (mid-Oct to 15 Jan), then KI's scholarship window runs 8–24 Feb 2027; Lund's opens in early February",
    deadlineMonths: [10, 11, 12, 1, 2],
    url: "https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students",
    checked: "2026-10",
    why: "The Swedish scholarship every list recommends to Indians, the Swedish Institute's, is not open to you: it covers 34 named countries and India is not one. What IS open is narrower and nationality-blind. Karolinska's Global Master's Scholarship and Lund's Global Scholarship both ask only that you be a non-EU student who owes tuition, and both can cover all of it. Neither pays a stipend, so this is a route for someone who can fund their own living costs.",
    reqs: [
      "Citizen of a country outside the EU/EEA and Switzerland, liable for tuition fees",
      "A complete application to the degree programme in the regular round; only admitted students are considered at KI",
      "NOT eligible: the Swedish Institute Scholarship for Global Professionals, which excludes India"
    ],
    steps: [
      "Apply to the master's through universityadmissions.se between mid-October and 15 January. Both scholarships are decided on the programme application, so that is where the CV and statement have to be strong.",
      "For Karolinska, apply for the scholarship directly to KI between 8 and 24 February 2027; results come out on 26 April. KI runs the strongest public health, epidemiology and global health master's in Scandinavia.",
      "For Lund, rank the Lund programme as your first choice: the university says it gives that preference. Awards range from 25% to 100% of tuition.",
      "Work out your living budget before you apply. A tuition-only award does not help if you cannot show the Migration Agency the rest."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "holland-orange",
    name: "NL Scholarship (formerly the Holland Scholarship)",
    org: "Dutch Government / Nuffic",
    type: "scholarship", country: "Netherlands", city: "Various",
    fields: ["pubhealth", "global", "compbio", "systems"],
    stages: ["grad", "pg"], funding: "partial",
    money: "€5,000 in the first year only · not renewable, and not a full ride",
    duration: "1–2 years",
    window: "The 2027-28 round is open. Each participating university sets its own closing date for the scholarship, usually 1 February or 1 May, and lists it on its own website",
    deadlineMonths: [11, 12, 1, 2, 3, 4, 5],
    url: "https://www.studyinnl.org/finances/nl-scholarship",
    checked: "2026-10",
    why: "Dutch universities teach almost everything in English at masters level and Rotterdam, Amsterdam and Maastricht are serious names in epidemiology and health policy. The award itself is small and deliberately easy to apply for — treat it as a discount on a plan you can already almost afford, never as the thing that makes the Netherlands possible.",
    reqs: ["Non-EEA national", "Applying to a participating Dutch institution", "First time studying in the Netherlands"],
    steps: [
      "Apply to the university first, then to the NL Scholarship through that university by 1 February.",
      "Search for the award under its current name. It was renamed from the Holland Scholarship, and most of the blog posts and listicles still carry the old name and the old link.",
      "The Orange Knowledge Programme, which older guides pair with this one, closed to new applications — do not build a plan around finding it.",
      "Dutch tuition for non-EU students is €15,000–20,000, so a €5,000 award is a real dent but not a solution on its own."
    ],
    indiaSpecific: false, competitiveness: "accessible", workExp: 0
  },
  {
    id: "india-alliance",
    name: "DBT/Wellcome Trust India Alliance Fellowships",
    org: "India Alliance",
    type: "fellowship", country: "India", city: "Various",
    fields: ["neuro", "psych", "genomics", "biochem", "compbio", "infect"],
    stages: ["pg"], funding: "full",
    money: "Early Career Fellowship: full salary + research consumables + travel, for 5 years",
    duration: "5 years",
    window: "Fellowship rounds open early in the year. In 2026 Round 1 ran from February to May: Early Career Fellowships in basic science 2 February to 16 March, Intermediate and clinical and public health Early Career Fellowships 20 February to 23 March, and the team grants into May. The apply page listed no second round in December 2026, so expect the 2027 round from February",
    deadlineMonths: [2, 3],
    url: "https://www.indiaalliance.org/apply",
    why: "The single most important structural fact for an Indian clinician-researcher: India Alliance runs a Clinical and Public Health Research fellowship stream where a medical degree plus a research record can substitute for a PhD. You can lead your own funded research programme in India without ever doing a doctorate. Almost nobody uses this.",
    reqs: [
      "MBBS/MD/MS/DNB with a demonstrated research record. A PhD is NOT required for the clinical stream",
      "A host institution in India that will support you",
      "A mentor and a clear five-year research plan"
    ],
    steps: [
      "Read the Clinical and Public Health Research Fellowship criteria specifically. It is a different track from the basic-science one.",
      "You need a host institution and a sponsor before you apply. Build that relationship during residency, not after.",
      "Two calls a year means a missed deadline costs six months, not a year.",
      "This is the endgame for anyone who wants to stay in India and still run real research. Work backwards from it."
    ],
    indiaSpecific: true, competitiveness: "high", workExp: 3
  },
  {
    id: "wellcome-emcr",
    name: "Wellcome Early-Career and Career Development Awards",
    org: "Wellcome Trust, UK",
    type: "fellowship", country: "UK", city: "Various / home country",
    fields: ["global", "infect", "pubhealth", "neuro", "genomics"],
    stages: ["pg"], funding: "full",
    money: "Salary + research costs, held at an eligible host organisation",
    duration: "5 years (Early-Career), 8 years (Career Development)",
    window: "Distinct calls with fixed closing dates; check the scheme page each quarter",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://wellcome.org/research-funding",
    why: "Wellcome funds researchers to build a group where they already are, rather than requiring permanent relocation. For a doctor who wants a research career without emigrating, this is the model, but read the next line before you spend a month on it.",
    reqs: [
      "Health-related research with a specific, answerable question",
      "An eligible host organisation and a sponsor",
      "A doctorate OR equivalent clinical research experience"
    ],
    steps: [
      "If you are based in India, start at India Alliance, not here. Wellcome's own guidance routes India-based applicants there, and the International Training Fellowship that older guides point you to is closed. The page for it now exists only to say so.",
      "Wellcome's India route is the DBT/Wellcome India Alliance, which is separately listed on this site and whose clinical stream does not require a PhD. That is the entry worth your month.",
      "Come back to Wellcome direct once you hold a position at an eligible host organisation outside India, or a joint appointment that gives you one.",
      "Wellcome cares intensely about the research question. Vague proposals about 'AI in healthcare' do not survive triage; a specific, answerable question does."
    ],
    indiaSpecific: false, competitiveness: "high", workExp: 3
  }
];
