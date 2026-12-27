// All personal content for the site lives here.
// Sourced from LinkedIn (Nov 2026) and the previous portfolio's project write-ups.

export const site = {
  url: "https://mariano-perdices.vercel.app",
  title: "Mariano Perdices",
  description:
    "Mariano (Yano) Perdices. SUTD Computer Science and Design student, ASEAN Scholar, and CFA Research Challenge national finalist. Data, AI and software projects.",
};

export const person = {
  name: "Mariano Perdices",
  nickname: "Yano",
  headline: "ASEAN Scholar and CFA Research Challenge national finalist",
  intro:
    "I study Computer Science and Design in Singapore, at SUTD. I build machine learning models, AI apps and small tools that automate repetitive work.",
  location: "Singapore",
  timeZone: "Asia/Singapore",
  availability: "Open to on-site or hybrid roles in Singapore, and to remote work.",
  avatar: "/images/avatar.jpg",
  email: "marianoperdices2010@gmail.com",
  calendar: "https://cal.com/mariano-perdices",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mariano-perdices/" },
    { label: "GitHub", href: "https://github.com/Yano789" },
  ],
};

export type Experience = {
  org: string;
  role: string;
  kind: string;
  start: string;
  end: string;
  place: string;
  points: string[];
  skills: string[];
};

export const experience: Experience[] = [
  {
    org: "FUJIFILM Business Innovation Singapore",
    role: "Digital Transformation Intern",
    kind: "Internship",
    start: "Sep 2025",
    end: "Dec 2025",
    place: "Singapore, hybrid",
    points: [
      "Built internal apps and automated manual workflows with Microsoft Power Apps, Power Automate and SharePoint.",
      "Placed 3rd in FBSG Innovfest as part of the digital transformation team.",
    ],
    skills: ["Power Apps", "Power Automate", "SharePoint", "Excel"],
  },
  {
    org: "Aboitiz Data Innovation",
        role: "Data Solutions Intern",
    kind: "Internship",
    start: "Oct 2022",
    end: "Aug 2023",
    place: "Singapore, hybrid",
    points: [
      "Wrote Python scripts on Databricks that cleaned partner PDFs and loaded them into a partner relationship database.",
      "Mapped the partner data as network graphs in Gephi so the team could see how partners were connected.",
    ],
    skills: ["Python", "pandas", "NumPy", "Databricks", "Gephi", "Team leadership"],
  },
];

export const leadership = [
  { role: "House Guardian, Senior Member", org: "SUTD", when: "2026 to 2027" },
  { role: "Secretary, Golf Interest Group", org: "SUTD", when: "2025 to now" },
  { role: "Residential Assistant (House Guardian)", org: "SUTD", when: "2024 to 2025" },
  { role: "Vice President, Volleyball Club", org: "SUTD", when: "2024 to 2025" },
  { role: "Orientation Group Leader", org: "SUTD Student Government", when: "2024" },
  { role: "Student Body Vice President", org: "PAREF Springdale School", when: "2021 to 2022" },
  { role: "Student Body Secretary", org: "PAREF Springdale School", when: "2020 to 2021" },
];

export const education = [
  {
    school: "Singapore University of Technology and Design",
    detail: "Bachelor’s degree, Computer Science and Design",
    when: "2023 to 2027",
  },
  {
    school: "IE University",
    detail: "Exchange semester, Computer Science and Artificial Intelligence",
    when: "Jan to May 2026",
  },
  {
    school: "University of California, Berkeley",
    detail: "Summer program: Field Study of Buildings and Cities; Technology, Society and Culture",
    when: "Summer 2024",
  },
  {
    school: "PSB Academy",
    detail: "Diploma in InfoComm Technology",
    when: "2022 to 2023",
  },
  {
    school: "PAREF Springdale School, Cebu",
    detail: "High school, STEM strand. Top of batch 2022, grade 97",
    when: "2010 to 2022",
  },
];

export const honors = [
  { title: "Singtel Information Systems and Programming Award, Honourable Mention, for Kairo", by: "Singtel and SUTD", year: "2025", team: "kairo" },
  { title: "CFA Institute Research Challenge, national finalist", by: "CFA Institute", year: "2024", team: "cfa-research-challenge" },
  { title: "CFA Institute Research Challenge, 1st place in SUTD’s internal selection", by: "CFA Institute and SUTD", year: "2023", team: "cfa-research-challenge" },
  { title: "ASEAN Undergraduate Scholarship", by: "SUTD", year: "2023" },
  { title: "Bene Award", by: "PAREF Springdale School", year: "2022" },
  { title: "Best Research Presenter", by: "PAREF Springdale School", year: "2022", with: "Ethan Ong" },
  { title: "Top of the graduating batch, 1st of 38 (grade average 97)", by: "PAREF Springdale School", year: "2022" },
];

export const certifications = [
  { title: "Kubernetes Fundamentals", by: "Dell Technologies", year: "2026" },
  { title: "Docker Fundamentals", by: "Dell Technologies", year: "2025" },
  { title: "Designing and Building AI Products and Services", by: "MIT xPRO professional certificate", year: "May 2023" },
  { title: "Diploma in InfoComm Technology", by: "PSB Academy", year: "2023" },
];

export const skills = [
  { group: "Data and AI", items: ["Python", "pandas", "scikit-learn", "Machine learning", "LLM apps", "Data visualization", "Jupyter"] },
  { group: "Software", items: ["Java and Android", "React", "Node.js", "SQL and MySQL", "Docker", "Kubernetes"] },
  { group: "Business tools", items: ["Power Apps", "Power Automate", "SharePoint", "Excel", "Financial modeling"] },
  { group: "Design", items: ["Figma", "Rhino 3D", "Presentation design"] },
];

// Timeline chart: one row per track, dates as decimal years.
export type Bar = { label: string; start: number; end: number; note: string; kind: "work" | "study" | "lead" };
export type Milestone = { label: string; at: number; note: string };

export const timeline: { range: [number, number]; now: number; rows: { name: string; bars: Bar[] }[]; milestones: Milestone[] } = {
  range: [2020, 2027.5],
  now: 2026.9,
  rows: [
    {
      name: "Work",
      bars: [
        { label: "Aboitiz", start: 2022.75, end: 2023.6, kind: "work", note: "Data Solutions intern. Python and Databricks pipelines that turned PDFs into a partner database." },
        { label: "CFA Challenge", start: 2023.75, end: 2024.12, kind: "work", note: "Equity research team of four. Argued a contrarian SELL on Sembcorp Industries and reached the national finals." },
        { label: "FUJIFILM", start: 2025.67, end: 2025.99, kind: "work", note: "Digital Transformation intern. Built Power Apps tools; the team came 3rd in FBSG Innovfest." },
      ],
    },
    {
      name: "Study",
      bars: [
        { label: "PAREF Springdale", start: 2020, end: 2022.35, kind: "study", note: "STEM strand in Cebu. Top of batch 2022." },
        { label: "PSB Academy", start: 2022.45, end: 2023.5, kind: "study", note: "Diploma in InfoComm Technology." },
        { label: "SUTD", start: 2023.67, end: 2027.3, kind: "study", note: "Computer Science and Design, as an ASEAN Scholar." },
      ],
    },
    {
      name: "Abroad",
      bars: [
        { label: "UC Berkeley", start: 2024.37, end: 2024.62, kind: "study", note: "Summer program on cities, technology and society." },
        { label: "IE exchange", start: 2026.0, end: 2026.38, kind: "study", note: "Exchange semester in Computer Science and Artificial Intelligence." },
      ],
    },
    {
      name: "Leadership",
      bars: [
        { label: "Student body", start: 2020.45, end: 2022.2, kind: "lead", note: "Secretary, then Vice President of the PAREF Springdale student body." },
        { label: "Orientation, then RA", start: 2024.27, end: 2025.65, kind: "lead", note: "Led an orientation group in 2024, then served as a House Guardian in the SUTD residences from Sep 2024 to Aug 2025." },
      ],
    },
    {
      name: "Stage",
      bars: [
        { label: "Bands Club", start: 2023.7, end: 2025.15, kind: "lead", note: "Performed with the SUTD Bands Club in Camp Rock, SpringHeads 2024 and 2025, Night Fiesta and more." },
      ],
    },
    {
      name: "Clubs",
      bars: [
        { label: "Volleyball VP", start: 2024.0, end: 2025.0, kind: "lead", note: "Vice President of the SUTD Volleyball Club. Managed the recreational sessions three times a week, year-round." },
        { label: "Golf", start: 2025.0, end: 2026.9, kind: "lead", note: "Secretary of the SUTD Golf Interest Group. Helped manage the virtual golf simulator and guided members on the range." },
      ],
    },
  ],
  milestones: [
    { label: "MIT AI certificate", at: 2023.38, note: "Designing and Building AI Products and Services." },
    { label: "Singtel award", at: 2025.45, note: "Singtel Information Systems and Programming Award." },
  ],
};

// From SUTD MyJourney (verified co-curricular records), Dec 2026.

/** Bands Club performances, oldest first. */
export const performances = [
  { show: "Camp Rock", when: "Sep 2023" },
  { show: "SpookyDookie", when: "Nov 2023" },
  { show: "SpringHeads 2024 Concert", when: "Nov 2023 to Jan 2024" },
  { show: "Night Fiesta 2024", when: "Oct 2023 to Feb 2024" },
  { show: "Freshmen Welcome Dinner", when: "Sep 2024" },
  { show: "SpringHeads 2025", when: "Dec 2024 to Feb 2025" },
];

/** Inter-university games and club appearances. */
export const fixtures = [
  { event: "Singapore University Games 2025", team: "SUTD Volleyball", role: "Player", when: "Sep 2025" },
  { event: "Singapore University Games 2024", team: "SUTD Volleyball", role: "SUTD representative", when: "Sep to Oct 2024" },
  { event: "Fifth Row Showcase", team: "SUTD Volleyball", role: "Club representative", when: "Sep 2024" },
  { event: "SUTD Soccer Club", team: "Soccer", role: "Member", when: "2023" },
];

/** Campus and community roles outside the classroom. */
export const campusLife = [
  { title: "Orientation Group Leader", detail: "Led a group of freshmen through Freshmen Orientation 2024 for the Student Government.", when: "Apr to Sep 2024" },
  { title: "Open House campus guide", detail: "Showed visitors round as a House Guardian guide, and helped run the Volleyball Club’s booth.", when: "2024 and 2025" },
  { title: "Senior House Guardian", detail: "Back in the residences as a senior House Guardian.", when: "Sep 2026 to May 2027" },
  { title: "Marketwatch Club", detail: "Member of SUTD’s investing and markets club.", when: "Jul 2023 to Jan 2024" },
  { title: "Rotaract beach cleanup", detail: "Volunteered with the Rotaract Club.", when: "Oct 2023" },
];

/** On the timetable this term (Sep 2026). */
export const currentCourses = [
  "Capstone 1",
  "Compiler Design and Program Analysis",
  "Cloud Computing and Internet of Things",
  "Philosophy of Artificial Intelligence",
];

/** Languages spoken. From Yano's résumé. */
export const languages = ["English", "Spanish", "Cebuano"];

/** Community work before university. From Yano's résumé. */
export const community = [
  {
    title: "SUGBU Young Leaders",
    when: "2016 to 2021",
    detail:
      "Five years with a youth group in Cebu. He coordinated 200 buckets of relief goods for typhoon-hit towns.",
  },
  {
    title: "PAREF Springdale student council",
    when: "2020 to 2022",
    detail:
      "Secretary, then Vice President. School-wide events during COVID drew 1,000 people.",
  },
  {
    title: "Rotaract Club beach cleanup",
    when: "Oct 2023",
    detail: "First-term volunteering with the SUTD Rotaract Club.",
  },
];

/** Essays and papers, used for the Opinion pages. Summaries of Yano's own coursework. */
export const essays = [
  {
    title: "A high score is not understanding",
    kicker: "Philosophy · 2026",
    source: "Group report on Oracle Cop, a fictional crime-prediction system",
    standfirst:
      "Oracle Cop claimed 99.91% accuracy. The report uses Searle’s Chinese Room to argue that right answers on their own prove nothing, and Turing’s viva voce to propose a better test of whether the system can explain why.",
    module: "02.183 Philosophy of Artificial Intelligence, SUTD",
    coauthors: "Ammond Wong Kar Jun, Wong Wei Han Andre, Sathyanarayanan Balamurugan and Thiha",
    cites: "Turing (1950); Searle (1980)",
  },
  {
    title: "Nobody is watching",
    kicker: "Philosophy · 2026",
    source: "Perdices’ section of the same report, on consciousness",
    standfirst:
      "Users came to believe Oracle Cop was conscious. Perdices blames the design. It had a human-sounding name, its live training looked like learning, and it seemed to have one watcher behind it when there were only separate calculations.",
    module: "02.183 Philosophy of Artificial Intelligence, SUTD",
    coauthors: "Ammond Wong Kar Jun, Wong Wei Han Andre, Sathyanarayanan Balamurugan and Thiha",
    cites: "Chalmers (2023); Birch (2026); Freiman (2022)",
  },
  {
    title: "Three forgeries",
    kicker: "Technology · 2024",
    source: "On Artificial Whiteness by Yarden Katz",
    standfirst:
      "The essay takes apart three myths used to sell AI. It sees from nowhere. It has moved past human thought. It finds truth by itself. Each one, Perdices argues, shifts responsibility away from the people who build it.",
    module: "Technology, Society and Culture, UC Berkeley",
    cites: "Katz (2020)",
  },
  {
    title: "Redefining power",
    kicker: "Books · 2024",
    source: "On Power and Progress by Daron Acemoglu and Simon Johnson",
    standfirst:
      "Perdices sorts power into four kinds, from persuasion to coercion, and asks which kind technology tends to hand to whom.",
    module: "Technology, Society and Culture, UC Berkeley",
    cites: "Acemoglu and Johnson (2023)",
  },
  {
    title: "Heritage versus hegemony",
    kicker: "History · 2025",
    source: "A review of Commissioner Lin and the Opium War by Hsin-pao Chang",
    standfirst:
      "A 1964 history of the Opium War, read two ways. One is as a story of victimhood. The other is as a book shaped by the Vietnam War years in which it was written.",
    module: "02.102 The World Since 1400, SUTD",
    cites: "Chang (1964)",
  },
  {
    title: "A coffin too big, a mirror gone cloudy",
    kicker: "Literature · 2024",
    source: "On The Pillow Book and The Coffin Is Too Big for the Hole",
    standfirst:
      "Both The Pillow Book and The Coffin Is Too Big for the Hole look down on other people. The essay traces that snobbery to fear of fading, of being forgotten, and of ending up the same size as everyone else.",
    module: "HASS literature elective, SUTD",
    cites: "Shōnagon (trans. Morris, 1967); Kuo (2005)",
  },
  {
    title: "Veil of Equality",
    kicker: "Fiction · 2024",
    source: "An original short story by four SUTD students",
    standfirst:
      "A student opens a glowing book in the library and wakes up in Khopeskia, a walled city run on rules. The escape leads to Plutarchia, a democracy whose majority has voted everyone unlike itself into a soldier caste.",
    excerpt:
      "Khopeskia suffocated its citizens with control, while Plutarchia, beneath its facade of freedom, enabled the tyranny of the majority.",
    cover: true,
    byline: "Valerie Lim, Nadine Moiras, Beatriz Ong and Mariano Perdices, SUTD",
  },
  {
    title: "From one faith to many skills",
    kicker: "Sociology · 2023",
    source: "A reflection on Durkheim and a class in Cebu",
    standfirst:
      "A Springdale class first held together through shared faith, which Durkheim calls mechanical solidarity. Later it divided into subject experts who tutored one another. That is his organic solidarity.",
    module: "First-year HASS, SUTD",
    cites: "Durkheim (1893)",
  },
];

/** The CFA Institute Research Challenge, as a market listing. */
export const cfa = {
  company: "Sembcorp Industries",
  ticker: "SGX: U96",
  call: "SELL",
  result: "National finalist, Singapore",
  internal: "1st, SUTD internal selection",
  when: "Oct 2023 to Feb 2024",
};

/** High-school research, from the résumé. */
export const research = {
  title: "The relationship between screen time and sleep latency among male adolescent students",
  award: "Best Research Presenter, PAREF Springdale School",
  with: "Ethan Ong",
  year: "2022",
};
