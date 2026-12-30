/* Meetings that take an abstract from a student, and the way onto a review team.

   Added December 2026. Every rule, fee and date below was read on the
   organiser's own page between 24 and 30 December 2026.

   takes: what the call accepts, for the "Takes an abstract" and "Takes a
   systematic review" filters in Browse and the /conferences/ page.
     "abstract"  a student can send an abstract
     "review"    the rules say in writing that a systematic or literature
                 review counts (or, for Cochrane Engage, the work IS a review)
   Leave "review" off when the rules are silent, and say so in the steps. */
window.DB = window.DB || {};
window.DB.research = window.DB.research || [];

window.DB.research.push(
  {
    id: "apa-annual-meeting",
    name: "American Psychiatric Association Annual Meeting: new research posters",
    org: "American Psychiatric Association",
    type: "conference", country: "USA", city: "New York (2027)",
    fields: ["psych", "neuro", "pubhealth"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "self",
    takes: ["abstract", "review"],
    money: "Registration for a medical student who is not a member is $345 until 27 January 2027 and $378 until 31 March, in person or online. Travel and the visa are yours to pay",
    duration: "5 days: 1–5 May 2027",
    window: "Poster submissions for the May 2027 meeting close on 8 January 2027 at 5 pm US Eastern time. APA's page calls that day a Thursday and it is a Friday, so finish by the 7th",
    deadlineMonths: [12, 1], closes: "2027-01-08",
    url: "https://www.psychiatry.org/psychiatrists/education/meeting-submission-and-guidelines/annual-meeting-submission-guidelines",
    checked: "2026-12",
    why: "Its rules accept a literature review by name, so a student with no ward data can still enter. The review has to state its methods, databases and keywords, and say what it adds to what is already known.",
    reqs: [
      "Medical students may submit, and are asked to go over the proposal with a faculty mentor first",
      "Finished work, in an abstract of up to 3,000 characters, with three or more recent peer-reviewed references",
      "A single case study does not qualify",
      "The presenter registers, pays and is there to present"
    ],
    steps: [
      "Make your APA profile and fill in the disclosure forms first. Every presenter has to finish them before the committee sees the proposal.",
      "Show the abstract to a faculty member before you send it. The guidelines ask students to do exactly that.",
      "Look up the wait for a US visitor visa at your consulate before you register. Registration is refunded in full until 10 February 2027.",
      "Keep a copy of your student ID in English ready. The student rate needs it, and registrations without it are cancelled."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "iscoms",
    name: "ISCOMS: International Student Congress of (bio)Medical Sciences",
    org: "University Medical Center Groningen",
    type: "conference", country: "Netherlands", city: "Groningen",
    fields: ["clinical", "neuro", "onco", "genomics", "biochem", "pubhealth"],
    stages: ["pre", "clin", "intern"], funding: "partial",
    takes: ["abstract", "review"],
    money: "€10 to submit each abstract, with a waiver for real hardship. The three congress days cost €55 in 2026. A small travel grant opens on 15 February and closes on 1 March 2027",
    duration: "4 days: 7–10 June 2027",
    window: "Abstracts for the June 2027 congress close on 13 January 2027. Results come in February",
    deadlineMonths: [12, 1], closes: "2027-01-13",
    url: "https://iscoms.com/abstract-submission/",
    checked: "2026-12",
    why: "An international congress where every talk and poster is a student's own work. It takes systematic reviews and meta-analyses, and it takes preliminary results, so a project from this year can go in before it is finished.",
    reqs: [
      "A current student; one student presents each abstract",
      "Up to 350 words: title, introduction, methods, results, conclusion and keywords",
      "Case studies, narrative reviews and literature studies are refused. Systematic reviews and meta-analyses are the only exception"
    ],
    steps: [
      "If yours is a rapid review, a scoping review or an evidence map, ask iscoms@umcg.nl whether it counts before you pay the €10.",
      "The fee waiver has the same deadline as the abstract and needs a signed motivation letter and a letter from your college.",
      "Have the travel-grant papers ready by mid-February: a motivation letter of up to 350 words, a stamped letter from your supervisor, a budget and a CV. The organisers say only a small share of applicants get one.",
      "Registration for the ISCOMS Research Fellowships runs over the same two weeks as the travel grant, so read about both together."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "ean-congress",
    name: "European Academy of Neurology Congress",
    org: "European Academy of Neurology",
    type: "conference", country: "Sweden", city: "Gothenburg (2027)",
    fields: ["neuro", "clinical"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "self",
    takes: ["abstract"],
    money: "The presenter pays to register. Bursaries (free registration and up to four nights in a hotel) go to members from listed countries, and India is not on the 2027 list",
    duration: "4 days in mid-June 2027",
    window: "Abstracts for the June 2027 congress close on 14 January 2027 at 23:59 Central European Time",
    deadlineMonths: [12, 1], closes: "2027-01-14",
    url: "https://www.ean.org/congress2027/abstracts/public-submission-instructions",
    checked: "2026-12",
    why: "Undergraduates can join the academy as student members and present beside neurologists. Useful if neurology is already your subject and you have results in hand; otherwise the lack of a bursary for India makes it an expensive first conference.",
    reqs: [
      "New, original results that are not published before the congress",
      "Up to 250 words in introduction, methods, results and conclusion",
      "The presenter must register once accepted, and may present up to three abstracts"
    ],
    steps: [
      "Set up a MyEAN profile early. The submission form only opens from an active one.",
      "Tick the box if you used AI to polish the writing. The academy asks for it.",
      "Nepal, Egypt, Brazil and eleven other countries are named for bursaries and India is not. Write to the academy to confirm before you give up on one."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "amee-conference",
    name: "AMEE Conference: medical and health professions education",
    org: "AMEE",
    type: "conference", country: "Global", city: "Helsinki and online (2027)",
    fields: ["systems", "clinical"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "self",
    takes: ["abstract"],
    money: "India is on AMEE's list of resource-constrained countries: the online conference is €123 until 31 May 2027 and €138 after it. In person it is €250, then €275. Tax is added",
    duration: "5 days: 28 August to 1 September 2027",
    window: "Short communications and ePosters close on 19 January 2027 at 23:59 UK time. Decisions come on 2 April",
    deadlineMonths: [12, 1], closes: "2027-01-19",
    url: "https://amee.org/events/amee-2027/abstract-submission/",
    checked: "2026-12",
    why: "A short communication can be given online, so a student in India can speak at an international conference on medical education with no flight and no visa. If you have ever measured how your batch learns, sleeps or copes, this is a place that wants to hear it.",
    reqs: [
      "The work has to be about educating health professionals. Purely clinical research is turned away",
      "Complete or interim findings",
      "You can present two pieces at most"
    ],
    steps: [
      "Pick \"short communication\" if you want to present online. ePosters are shown in person or on demand.",
      "Choose the track by the teaching problem you studied, and leave the method out of that decision. AMEE says abstracts in the wrong track may be rejected.",
      "Use AMEE's free guide to writing an abstract, linked from the same page, before you submit."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "hiv-science-scholarship",
    name: "HIV Science Geneva 2027: scholarship and abstracts",
    org: "International AIDS Society",
    type: "conference", country: "Switzerland", city: "Geneva (2027)",
    fields: ["infect", "global", "pubhealth", "psych"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "partial",
    takes: ["abstract"],
    money: "The scholarship can pay for registration, a return economy flight, a single hotel room and a daily allowance. You ask for the parts you need, and not everyone chosen gets all of them. If you pay yourself, a student from a lower-middle-income country pays $210 for both meetings until 9 February 2027",
    duration: "6 days: 10–15 July 2027",
    window: "Scholarship applications and abstracts both close on 20 January 2027 at 23:59 Central European Time. Results come by the end of March",
    deadlineMonths: [12, 1], closes: "2027-01-20",
    url: "https://www.iasociety.org/conferences/hivscience2027/take-part/scholarships",
    checked: "2026-12",
    why: "One form can pay for the whole trip, and the rules put people from low- and middle-income countries, people under 35, first-time applicants and accepted presenters first. You can apply without an abstract. Mental health, tuberculosis and stigma each have their own abstract category.",
    reqs: [
      "18 or older on 9 July 2027, and working, volunteering or studying in the HIV field",
      "A signed recommendation in English on the letterhead of someone who knows your HIV work, dated within two months",
      "Free to be in Geneva from 9 to 16 July 2027 for both meetings",
      "For an abstract: up to 350 words with results, in English, and not published or presented before unless something in it is new"
    ],
    steps: [
      "Be honest with yourself about \"in the HIV field\". A posting or project at an ART centre, a Red Ribbon Club or a community group is what the letter has to describe.",
      "Ask for the letter this week. An application with a missing, unsigned or old letter is thrown out.",
      "Send the abstract first, then the scholarship form from the same email address, so the two are linked.",
      "Write the answers yourself. Translation and spelling tools are allowed; answers generated by AI are treated as invalid.",
      "Do not register or book anything before the result. Costs you paid earlier are not refunded, and applicants keep the early fee for two weeks after it."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "nsrf-utmb",
    name: "National Student Research Forum",
    org: "University of Texas Medical Branch, Galveston",
    type: "conference", country: "USA", city: "Galveston, Texas",
    fields: ["clinical", "biochem", "neuro", "psych", "pubhealth"],
    stages: ["pre", "clin", "intern"], funding: "self",
    takes: ["abstract"],
    money: "You pay to register only after the abstract is accepted, and the page does not say how much. Prizes run from $300 to $700 for talks and from $300 to $500 for posters",
    duration: "One day: 27 March 2027",
    window: "Submissions for the March 2027 forum opened on 21 December 2026. The page gives two closing dates, 21 January and 22 January 2027, so send it by the 21st",
    deadlineMonths: [12, 1], closes: "2027-01-21",
    url: "https://www.utmb.edu/nsrf",
    checked: "2026-12",
    why: "Students have run this forum since 1960, and it takes student research from outside the United States. More than 200 presentations fit into one day, so it is a kinder first American conference than a specialist society's meeting.",
    reqs: [
      "Unpublished work that will still be unpublished on the day",
      "250 words or fewer and 2,500 characters or fewer, spaces included: introduction, methods, results and conclusion",
      "Up to two abstracts, and you must be there to present them",
      "The FAQ says case studies are not accepted"
    ],
    steps: [
      "Email nsrfgalv@utmb.edu with two questions before you submit: what the fee is, and whether a review of published studies counts as research. The page answers neither.",
      "Enter the Osler essay with the same project. It is up to 1,000 words, has the same deadline and wins $500.",
      "Check the wait for a US visitor visa at your consulate first. March is close."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "rcpsych-congress",
    name: "RCPsych International Congress: poster presentations",
    org: "Royal College of Psychiatrists",
    type: "conference", country: "UK", city: "Glasgow (2027)",
    fields: ["psych", "neuro", "systems", "pubhealth"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "partial",
    takes: ["abstract"],
    money: "A limited number of bursaries for eligible medical students, foundation doctors and resident doctors. Without one, the presenter pays for registration and travel",
    duration: "4 days: 14–17 June 2027; a presenter has to attend at least one",
    window: "Poster abstracts for the June 2027 congress close on 29 January 2027 at 11:59 pm UK time. Results come in mid-March",
    deadlineMonths: [12, 1], closes: "2027-01-29",
    url: "https://www.rcpsych.ac.uk/events/international-congress/congress/poster-presentations-2027",
    checked: "2026-12",
    why: "It takes audits, service evaluations, teaching projects and case studies as well as research, which are the kinds of work a student or intern in India can finish. The 500 highest-scoring eligible abstracts are printed in the BJPsych Open supplement.",
    reqs: [
      "Original work in English that is not published, and will not be before the congress",
      "Up to 400 words under Aims, Methods, Results and Conclusion, with findings in it. \"Data will be available\" is refused",
      "A title of up to 100 characters and up to five named authors"
    ],
    steps: [
      "Tick the box for a bursary when you submit. Only the presenting author can have one.",
      "The rules do not say whether a review of published studies counts as research. Ask congress.posters@rcpsych.ac.uk before you write one up for them.",
      "Work you have already presented somewhere can go in, but it cannot then be printed in the supplement.",
      "Declare any AI help. The form asks, and the publisher's policy applies."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "eshg-conference",
    name: "European Human Genetics Conference (ESHG 2027)",
    org: "European Society of Human Genetics",
    type: "conference", country: "Netherlands", city: "Rotterdam, and online",
    fields: ["genomics", "clinical", "neuro", "psych", "onco"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "partial",
    takes: ["abstract"],
    money: "From a lower-middle-income country the fee is €55 online or €155 in person (€30 or €130 for members). Ten fellowships kept for Asia add free registration and €600 towards travel",
    duration: "4 days: 12–15 June 2027",
    window: "Abstracts and fellowship requests both close on 4 February 2027 at 23:59 Central European Time. Results come in early April",
    deadlineMonths: [12, 1, 2], closes: "2027-02-04",
    url: "https://2027.eshg.org/abstracts/",
    checked: "2026-12",
    why: "A full European congress you can present at from India. E-posters can be presented online, the online fee is €55, and accepted abstracts are printed in a supplement of the European Journal of Human Genetics.",
    reqs: [
      "Results and a clear structure. Abstracts without results are rejected",
      "One abstract as presenting author; you can be a co-author on any number",
      "The subject is human genetics, which here includes psychiatric and neurological conditions, cancer, genetic counselling, ethics and education",
      "Fellowship: a student or early-career investigator who joins ESHG for 2027 and ticks the fellowship box inside the abstract form"
    ],
    steps: [
      "Ask for the e-poster format when you submit if you plan to stay in India. Talks and printed posters need you in Rotterdam.",
      "Have proof of your current studies ready as a PDF before you open the form. The fellowship step asks for it.",
      "Check that India is on their reduced-fee list before you pay.",
      "Work presented before is allowed if you declare it. Ask conference@eshg.org whether a systematic review counts as results; the rules do not say."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "anzahpe-conference",
    name: "ANZAHPE Conference: health professions education in Australia",
    org: "Australian and New Zealand Association for Health Professional Educators",
    type: "conference", country: "Australia", city: "Sydney (2027)",
    fields: ["systems", "clinical"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "self",
    takes: ["abstract", "review"],
    money: "Students and people from developing countries pay AUD 670 until 5 May 2027, AUD 770 until 16 June and AUD 880 after it. One day costs AUD 350 to 560. No proof is asked for",
    duration: "4 days: 5–8 July 2027",
    window: "Abstracts for the July 2027 conference in Sydney close on 5 February 2027 at midnight, Australian Eastern Daylight Time. Authors hear in April",
    deadlineMonths: [12, 1, 2], closes: "2027-02-05",
    url: "https://www.anzahpeconference.com.au/call-for-abstracts",
    checked: "2026-12",
    why: "It has a format made for reviews: a five-minute Review Presentation for systematic and scoping reviews. The call invites health professional students by name, and the conference is in Sydney in the first full week of July.",
    reqs: [
      "The topic has to be health professions education: teaching, placements, student wellbeing, technology in learning, equity",
      "A 300-word abstract",
      "Every presenting author registers and pays"
    ],
    steps: [
      "Choose a question about students or teaching that published studies can answer, such as burnout, peer teaching or AI in study. A clinical question will not fit the streams.",
      "Send your best one. The committee may limit acceptance to one abstract for each presenter.",
      "Wait for the April decision, then register before 5 May for the lower rate and start the Australian visitor visa the same week."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "cdic-australia",
    name: "Communicable Diseases & Immunisation Conference",
    org: "Public Health Association of Australia",
    type: "conference", country: "Australia", city: "Cairns (2027)",
    fields: ["infect", "pubhealth", "global"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "self",
    takes: ["abstract"],
    money: "Student registration is AUD 885 until 23 April 2027 and AUD 1,110 after it; student members of the association pay AUD 585, then AUD 810. Watching online is AUD 330 for students",
    duration: "3 days: 22–24 June 2027",
    window: "Abstracts for the June 2027 conference in Cairns close on 14 February 2027",
    deadlineMonths: [12, 1, 2], closes: "2027-02-14",
    url: "https://www.cdic2027.com/submission",
    checked: "2026-12",
    why: "It takes practice projects as well as research, written up as the problem, what you did, the results and the lessons. A vaccination drive, an outbreak or an antibiotic audit from an Indian hospital fits that form.",
    reqs: [
      "The call describes its contributors as Australian professionals and does not say whether it takes work from other countries, so ask first",
      "Original work in English, 300 words at most",
      "Up to two abstracts for each presenting author, who must register and pay"
    ],
    steps: [
      "Email events@phaa.net.au before you write, and ask whether a student from an Indian medical college may present.",
      "Pick the format when you submit: a 10-minute talk, a 6-minute rapid-fire talk or a poster. The committee has the last word.",
      "Compare the student member and non-member prices. The gap is AUD 300, so check what joining costs."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "uq-visiting-elective",
    name: "University of Queensland Visiting Medical Elective",
    org: "Medical School, University of Queensland",
    type: "research", country: "Australia", city: "Brisbane and Queensland",
    fields: ["clinical", "psych", "neuro", "infect"],
    stages: ["clin"], funding: "self",
    money: "AUD 100 to apply, which is not refunded, and AUD 1,000 for the placement if you accept one. Travel, housing and living costs are yours",
    duration: "4 to 8 weeks, one elective in a calendar year",
    window: "For 17 May to 9 July 2027, apply between 22 February and 8 March 2027. For 12 July to 3 September 2027, apply between 12 and 26 April 2027",
    deadlineMonths: [2, 3, 4],
    url: "https://medical-school.uq.edu.au/visiting-medical-elective-program",
    checked: "2026-12",
    why: "Sydney, Melbourne and Tasmania ask for the final or second-to-last year. Queensland asks for one semester of clinical training, which makes a June or July elective in Australia possible earlier in the course.",
    reqs: [
      "Enrolled in a recognised medical degree, with at least one semester of clinical training done",
      "Graduates are not eligible",
      "A pass on your official transcript, and a UQ form signed by your college",
      "If your course is not taught in English, IELTS 7.0 in every band or a letter from your university",
      "The Gold Coast hospitals take final-year students only"
    ],
    steps: [
      "Get your college to sign the UQ authorisation form before the window opens. It is only two weeks long and late applications are refused.",
      "Match UQ's own term dates. The school says that will significantly improve your chances.",
      "Do not write to hospitals or consultants. The rules say every application goes through the school.",
      "Once you have an offer, start the Queensland Blue Card, the police check and the vaccine proofs at once. They are due four weeks before you begin.",
      "Places are limited and the school guarantees none, so have a second plan."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "cochrane-colloquium",
    name: "Cochrane Colloquium",
    org: "Cochrane",
    type: "conference", country: "Japan", city: "Kyoto (2027)",
    fields: ["pubhealth", "clinical", "global", "systems"],
    stages: ["clin", "intern", "grad", "pg"], funding: "self",
    takes: ["abstract"],
    money: "Registration fees for 2027 were not posted at the last check",
    duration: "3 days: 2–4 November 2027",
    window: "Abstract and workshop submissions for Kyoto open on 12 January 2027. The closing date was not posted at the last check",
    deadlineMonths: [1, 2],
    url: "https://colloquium-2027.cochrane.org/",
    checked: "2026-12",
    why: "Cochrane's own meeting, for the people who write systematic reviews and study how to do them well. If you have finished a review, or found a better way to run one, this is the audience that will read your methods closely.",
    reqs: [
      "The 2027 page has not yet said who may submit or how long an abstract can be. Read the call when it opens"
    ],
    steps: [
      "Leave your address on the page now to be told when the call opens.",
      "Send work about how reviews are made: screening, search, bias, translation, use in low-resource settings.",
      "Look for help with costs for people from low- and middle-income countries when registration is posted, and ask if you cannot find any."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "medium", workExp: 0
  },
  {
    id: "cochrane-engage",
    name: "Cochrane Engage: join a systematic review team",
    org: "Cochrane",
    type: "research", country: "Online", city: "Remote",
    fields: ["pubhealth", "clinical", "psych", "neuro", "infect", "global"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "free",
    takes: ["review"],
    money: "Free, remote and unpaid",
    duration: "From a few hours to a few months, by the task",
    window: "Rolling: teams post new tasks through the year",
    deadlineMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    url: "https://engage.cochrane.org/",
    checked: "2026-12",
    why: "Review teams post the help they need: screening studies, extracting data, translating, checking drafts. There is a section for beginners and one called Join an author team, and mental health is one of the topics. For a student with no guide at their own college, it is the shortest honest route onto a real systematic review.",
    reqs: [
      "None to browse; each task lists the skills it wants",
      "Some tasks ask for a language, which is where an Indian language helps"
    ],
    steps: [
      "Start with a beginner task and finish it on time. The next team will ask what you have done.",
      "Before you agree, ask in writing what you get for the work: a named credit, an acknowledgement or authorship.",
      "Do Cochrane Crowd's short training on spotting trials first. It is free and shows you how screening works.",
      "Check that the review is registered on PROSPERO before you give it a month of evenings."
    ],
    zeroCost: true, indiaSpecific: false, competitiveness: "accessible", workExp: 0
  },
  {
    id: "ash-annual-meeting",
    name: "American Society of Hematology Annual Meeting",
    org: "American Society of Hematology",
    type: "conference", country: "USA", city: "San Diego (2027)",
    fields: ["onco", "clinical", "genomics", "biochem"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "partial",
    takes: ["abstract"],
    money: "$95 to submit each abstract in 2026, not refunded. Trainees with high-scoring abstracts can win $500, and the best abstract by a medical student wins $2,000 plus an airfare and two hotel nights",
    duration: "4 days: 4–7 December 2027",
    window: "The next meeting is 4–7 December 2027. The last call ran from 2 June to 4 August 2026, so expect similar dates in 2027",
    deadlineMonths: [6, 7, 8],
    url: "https://www.hematology.org/Meetings/Annual-Meeting/Abstracts/Call-for-Abstracts",
    checked: "2026-12",
    why: "December in America with a prize set aside for medical students. India carries one of the world's largest burdens of thalassaemia and sickle cell disease, so a careful series from one Indian clinic has something to say here.",
    reqs: [
      "The presenting author has to be there in person",
      "Text only in the abstract: no tables or figures",
      "For an award, a letter from your senior investigator on the institution's letterhead, sent with the abstract"
    ],
    steps: [
      "Pick the project by February, so the data are complete by June. Haematology and pathology departments often hold registers nobody has written up.",
      "Tick the box for the Abstract Achievement Award and choose the medical student category.",
      "Book the US visa appointment when you submit in the summer. Decisions come in the autumn, which can be too late to begin."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 0
  },
  {
    id: "sabcs",
    name: "San Antonio Breast Cancer Symposium",
    org: "SABCS, with the American Association for Cancer Research",
    type: "conference", country: "USA", city: "San Antonio, Texas",
    fields: ["onco", "clinical", "genomics", "pubhealth"],
    stages: ["pre", "clin", "intern", "grad", "pg"], funding: "partial",
    takes: ["abstract"],
    money: "Scholar awards for medical students, graduate students, residents and postdoctoral fellows whose abstracts are accepted. One set of 24 paid $500 each. Registration is separate",
    duration: "4 days: 7–10 December 2027",
    window: "The 50th symposium is 7–10 December 2027. The last call ran from 1 May to 13 July 2026, so expect similar dates in 2027",
    deadlineMonths: [5, 6, 7],
    url: "https://sabcs.org/abstracts/",
    checked: "2026-12",
    why: "Medical students are named among the people its awards are for, and the subjects go well beyond the laboratory: screening, delays in care, quality of life, cost and case vignettes. Breast cancer is found late in much of India, and a surgical or radiotherapy unit there has the cases to show it.",
    reqs: [
      "Data not published or presented before, and not until the symposium",
      "Presented in person by someone named as an author when it was submitted"
    ],
    steps: [
      "Agree the author list before you submit. Names cannot be added after the deadline.",
      "Tick the box for the scholar awards when you submit. There is no separate application.",
      "Have the numbers final before May. Changes are refused once the call has closed."
    ],
    zeroCost: false, indiaSpecific: false, competitiveness: "high", workExp: 0
  }
);

Object.assign(window.DB.impact = window.DB.impact || {}, {
  "apa-annual-meeting": { t: 2, odds: "Not published; student posters are a normal part of the programme", effort: "15 hrs if the review is already done", note: "A psychiatry meeting that accepts a literature review by name. Go for the abstract and the people; the cost of the trip is the real decision." },
  "iscoms": { t: 2, odds: "Selective, against students only", effort: "10 hrs and €10", note: "Takes systematic reviews and preliminary results, and you compete with students instead of professors. The best first conference abroad on this list." },
  "ean-congress": { t: 3, odds: "Not published", effort: "10 hrs, plus the results you already have", note: "Strong if neurology is your subject and the data exist. No bursary for India, so a poster here costs a full trip." },
  "amee-conference": { t: 3, odds: "Not published", effort: "10 hrs, about €123 and no flight", note: "Present online from India at a low-income rate. Only for work about how health professionals learn." },
  "hiv-science-scholarship": { t: 1, odds: "Limited and highly competitive, by the organisers' own words", effort: "10 hrs and one good letter", note: "The only call here that can pay for all of it: flight, hotel, food and registration. Worth it if you have real HIV work behind you, even a small amount." },
  "nsrf-utmb": { t: 3, odds: "Not published; more than 200 presentations a year", effort: "8 hrs for a 250-word abstract", note: "A student forum with cash prizes and a gentle audience. The flight and visa cost more than the line on a CV is worth, unless you are already in the US that month." },
  "rcpsych-congress": { t: 2, odds: "Not published; bursaries are limited", effort: "10 hrs for 400 words", note: "An audit or a service evaluation counts, the best 500 abstracts are printed, and you need to attend for one day only." },
  "eshg-conference": { t: 3, odds: "Not published; ten fellowships for Asia", effort: "10 hrs, plus the results you already have", note: "The cheapest international congress on this list if you present online. It needs real genetics data, so it suits a student already on a genetics project." },
  "anzahpe-conference": { t: 3, odds: "Not published", effort: "12 hrs for the abstract, more for the review behind it", note: "A named slot for reviews and a student rate with no paperwork. It earns its place if you are in Australia in July anyway." },
  "cdic-australia": { t: 4, odds: "Uncertain until they confirm that work from abroad is accepted", effort: "One email, then 8 hrs", note: "Right month and right subject for an infectious-disease project. Ask before you write." },
  "uq-visiting-elective": { t: 3, odds: "Limited places, and the school says so twice", effort: "15 hrs of forms, about AUD 1,100 before travel", note: "A real clinical elective in June or July without being in the final year. It shows you the Australian system; it does not shorten the AMC route." },
  "cochrane-colloquium": { t: 3, odds: "Not published", effort: "15 hrs", note: "The right room for anyone serious about systematic reviews. Go once you have finished one." },
  "cochrane-engage": { t: 2, odds: "Open to anyone; good tasks go quickly", effort: "2–5 hrs a week", note: "Free, remote, and it puts you on real review teams. Agree credit in writing before you start." },
  "ash-annual-meeting": { t: 2, odds: "High bar; one top award for a medical student", effort: "Six months of data, then 15 hrs", note: "The strongest December meeting in America for an Indian student with haematology data, and the student prize pays the airfare." },
  "sabcs": { t: 3, odds: "High bar", effort: "Six months of data, then 15 hrs", note: "Medical students are named in the award rules. It needs a breast unit willing to share its numbers." }
});
