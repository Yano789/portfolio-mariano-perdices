export type TeamMember = { name: string; role: string; linkedIn?: string };
export type Section = { heading: string; body?: string; list?: string[] };

export type Project = {
  slug: string;
  title: string;
  year: string;
  myRole: string;
  summary: string;
  tags: string[];
  cover?: string;
  images?: string[];
  link?: { label: string; href: string };
  team?: TeamMember[];
  /** A general credit when teammates aren't named individually. */
  teamNote?: string;
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "paytient",
    title: "Paytient",
    year: "2025",
    myRole: "Chatbot and AI summarizer",
    summary:
      "An AI assistant for clinics that transcribes doctor–patient consultations, turns them into structured medical reports, and answers patient-specific questions. Built for the NUS-Guru Generative AI Challenge 2025.",
    tags: ["LLMs", "React", "Express", "Speech-to-text"],
    cover: "/images/projects/paytient/SlideDeck.jpg",
    images: [
      "/images/projects/paytient/15.jpg",
      "/images/projects/paytient/16.jpg",
      "/images/projects/paytient/17.jpg",
      "/images/projects/paytient/18.jpg",
      "/images/projects/paytient/19.jpg",
      "/images/projects/paytient/20.jpg",
    ],
    link: { label: "Source on GitHub", href: "https://github.com/Yano789/chAmpIon_NUS_GURU_Paytient" },
    team: [
      { name: "Amrita Varshini Kumar", role: "Project lead", linkedIn: "https://www.linkedin.com/in/amrita-varshini-kumar/" },
      { name: "Dharesan G K", role: "Project co-lead", linkedIn: "https://www.linkedin.com/in/dharesan/" },
      { name: "Ky Dinh Van", role: "Voice-to-text", linkedIn: "https://www.linkedin.com/in/kydinhvan/" },
      { name: "Mariano Perdices", role: "Chatbot and AI summarizer", linkedIn: "https://www.linkedin.com/in/mariano-perdices/" },
      { name: "Wei Chien Lau", role: "Figma", linkedIn: "https://www.linkedin.com/in/lauweichien/" },
      { name: "Yap Li Ying", role: "Figma", linkedIn: "https://www.linkedin.com/in/yap-li-ying/" },
    ],
    sections: [
      {
        heading: "What it does",
        list: [
          "Speech-to-text: hands-free notes during consultations, using the Deepgram API.",
          "AI medical summary: converts the conversation into a structured report with DeepSeek v3 via OpenRouter.",
          "Patient chatbot: answers questions in the context of that patient’s record.",
        ],
      },
      {
        heading: "My part",
        body: "I built the chatbot and the conversation summarizer, including the prompt engineering that keeps responses careful and the structure of the generated reports.",
      },
      {
        heading: "Stack",
        list: ["React with Vite", "Express.js", "OpenRouter (DeepSeek v3)", "Deepgram SDK", "PyAudio for capture"],
      },
      {
        heading: "What was hard",
        list: [
          "Getting audio buffering smooth enough for live transcription.",
          "Prompting for medical accuracy without the model overreaching.",
          "Handling sensitive data while passing it between Python and Node services.",
        ],
      },
    ],
  },
  {
    slug: "predicting-food-security-index-with-machine-learning",
    title: "Food Security Index model",
    year: "2024",
    myRole: "Data scientist",
    summary:
      "A regression model that predicts a country’s Food Security Index from 20+ economic, agricultural and health indicators, so policymakers can see which levers matter most.",
    tags: ["Python", "scikit-learn", "Regression", "Plotly"],
    cover: "/images/projects/food-security/slides-deck.jpg",
    images: ["/images/projects/food-security/fsi-webapp.jpg"],
    link: { label: "Source on GitHub", href: "https://github.com/Yano789/food_security_index_model" },
    team: [
      { name: "Nadine Verelia Moiras", role: "Data scientist", linkedIn: "https://www.linkedin.com/in/nadinemoiras/" },
      { name: "Valerie Lim Li Ting", role: "Researcher", linkedIn: "https://www.linkedin.com/in/valerie-lim-27986a244/" },
      { name: "Jing Yang Loke", role: "Software engineer" },
      { name: "Beatriz Acosta Ong", role: "Researcher", linkedIn: "https://www.linkedin.com/in/beatriz-ong-28115b1ba/" },
      { name: "Mariano Perdices", role: "Data scientist", linkedIn: "https://www.linkedin.com/in/mariano-perdices/" },
    ],
    sections: [
      {
        heading: "Approach",
        body: "We combined World Bank, FAO and Economist Impact data covering 187 countries over 20 years, then compared three models of increasing scope.",
      },
      {
        heading: "Results",
        list: [
          "Economic indicators only: R² 0.712",
          "Agricultural and economic: R² 0.791",
          "Full model with health and social indicators: R² 0.843",
        ],
      },
      {
        heading: "Findings",
        list: [
          "The Human Development Index was the strongest single predictor.",
          "Agricultural spending relates to food security non-linearly.",
          "The key drivers differ by region, so one policy does not fit all.",
        ],
      },
      {
        heading: "Stack",
        list: ["pandas for cleaning and imputation", "scikit-learn polynomial regression with cross-validation", "Plotly and matplotlib for the dashboard and reports"],
      },
    ],
  },
  {
    slug: "kairo",
    title: "Kairo",
    year: "2025",
    myRole: "Android developer",
    summary:
      "An Android app that puts SUTD campus life in one place: events, a calendar, a weekly timetable with clash detection, and Kai, a chatbot that edits your schedule from plain language. Won a Singtel Honourable Mention.",
    tags: ["Java", "Android", "Retrofit", "LLMs"],
    cover: "/images/projects/kairo-android-app/slides-deck.jpg",
    link: { label: "Source on GitHub", href: "https://github.com/Yano789/kairo" },
    team: [
      { name: "Sharon Ashok", role: "Team member" },
      { name: "Jafira Nassar", role: "Team member" },
      { name: "Amanda Gladys Bachtiar", role: "Team member" },
      { name: "Chintakunta Shreya", role: "Team member" },
      { name: "Nicholas Yap", role: "Team member" },
      { name: "Kh Ng", role: "Team member" },
      { name: "Mariano Perdices", role: "Android developer", linkedIn: "https://www.linkedin.com/in/mariano-perdices/" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "At SUTD, class schedules, campus events and fifth-row (co-curricular) activities live on different platforms. Kairo pulls them into one place and syncs the class timetable automatically, so a student checks one app instead of four.",
      },
      {
        heading: "Features",
        list: [
          "Discovery feed of campus and club events, with filters.",
          "Monthly calendar with colour-coded activity.",
          "Weekly timetable with custom events and clash detection.",
          "Kai, an assistant that schedules things for you through DeepSeek via OpenRouter.",
        ],
      },
      {
        heading: "Stack",
        list: ["Java and XML", "Material CalendarView", "ThreeTenABP", "Guava", "Retrofit"],
      },
      {
        heading: "What we learned",
        list: [
          "Picking the right data structures for a calendar that has to redraw fast.",
          "Balancing what is technically possible with what a tired student will actually tap.",
          "Keeping the architecture modular so features could be added without rewiring the app.",
        ],
      },
      {
        heading: "Recognition",
        body: "Kairo won an Honourable Mention in Singtel’s Information Systems and Programming Award at SUTD, June 2025.",
      },
    ],
  },
  {
    slug: "glamscan",
    title: "GlamScan",
    year: "2026",
    myRole: "Machine learning",
    summary:
      "Image search for cosmetics. Upload a photo of a product and GlamScan works out what it is and finds visually similar products, ranked by shade.",
    tags: ["CLIP", "FAISS", "Computer vision", "Python"],
    link: { label: "Source on GitHub", href: "https://github.com/Yano789/GlamScan" },
    teamNote: "my groupmates at IE University",
    sections: [
      {
        heading: "How it works",
        list: [
          "CLIP ViT-L-14 embeds the uploaded image and classifies the product type zero-shot (lipstick, blush, foundation and so on).",
          "The dominant colour is extracted so results with a similar shade rank higher.",
          "A FAISS index over 1,500+ products returns nearest neighbours, filtered to the same category.",
          "Runs on GPU with fp16 mixed precision for roughly 2 to 3 times faster inference.",
        ],
      },
    ],
  },
  {
    slug: "cfa-research-challenge",
    title: "CFA Institute Research Challenge",
    year: "2024",
    myRole: "Equity research team member",
    summary:
      "Wrote an equity research report and pitched a contrarian SELL recommendation on Sembcorp Industries (SGX: U96). The team reached the Singapore national finals.",
    tags: ["Financial modeling", "Valuation", "Equity research"],
    team: [
      { name: "Amrita Varshini Kumar", role: "Analyst", linkedIn: "https://www.linkedin.com/in/amrita-varshini-kumar/" },
      { name: "Ky Dinh Van", role: "Analyst", linkedIn: "https://www.linkedin.com/in/kydinhvan/" },
      { name: "Dharesan G K", role: "Analyst", linkedIn: "https://www.linkedin.com/in/dharesan/" },
      { name: "Mariano Perdices", role: "Analyst", linkedIn: "https://www.linkedin.com/in/mariano-perdices/" },
    ],
    sections: [
      {
        heading: "The work",
        body: "From October 2023 to February 2024 we modelled Sembcorp Industries from the ground up, wrote a full research report and pitched a contrarian SELL. We took first place in SUTD’s internal round and represented the university at the CFA Society Singapore national finals.",
      },
      {
        heading: "How it got built",
        body: "Countless hours at the whiteboards in SUTD’s Data Analytics lab. Our faculty advisor, Douglas Streeter Rolph, drilled presentation, storytelling through research, and equity valuation; our industry mentor, Melvin (TJ) Tan, pushed critical analysis and showed us how much room we had to improve.",
      },
    ],
  },
  {
    slug: "im-connected",
    title: "IM-CONNECTED",
    year: "2025",
    myRole: "Medicine scanner lead",
    summary:
      "A full-stack web app for caregivers, built for Lions Befrienders: a multilingual community forum, a medicine scanner that reads labels with OCR, and an AI chatbot. Made for SUTD’s Elements of Software Construction.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Tesseract", "Docker"],
    link: { label: "Source on GitHub", href: "https://github.com/Yano789/im-connected" },
    team: [
      { name: "Rayen Seah", role: "Frontend" },
      { name: "Sean Tan", role: "Forum" },
      { name: "Fazeela Basha", role: "Team member" },
      { name: "Iris Chan", role: "Team member" },
      { name: "Chadrick Liang", role: "Team member" },
      { name: "Kiah Yen Hoon", role: "Team member" },
      { name: "Mariano Perdices", role: "Medicine scanner and logger", linkedIn: "https://www.linkedin.com/in/mariano-perdices/" },
    ],
    sections: [
      {
        heading: "What it does",
        list: [
          "Community forum with threaded comments, image and video uploads and screen-reader support, translated with Google Cloud into all four of Singapore’s official languages.",
          "Medicine scanner and logger: photograph a label and the app works out what it is and logs it.",
          "AI chatbot with memory of past conversations, built on OpenAI’s Assistants API, that can also summarise forum threads.",
        ],
      },
      {
        heading: "My part: the medicine scanner",
        body: "I owned the medication identification subsystem. A photo goes through six variants of image pre-processing before Tesseract OCR reads it, so labels still come through under poor light and at odd angles. The text is then looked up through a cascade of drug databases, FDA, then NIH, then RxNav, then OpenFDA, with an OpenAI fallback when none of them has a match.",
      },
      {
        heading: "How it fit together",
        list: [
          "A modular Node.js and Express service with REST endpoints for image upload and medication lookup.",
          "Worked out the shared database schema with the forum’s developer so both subsystems stayed consistent without depending on each other.",
          "Agreed data formats and error handling with the frontend developer, and documented the API so integration didn’t stall.",
        ],
      },
      {
        heading: "Testing",
        body: "Jest for backend units, Vitest and React Testing Library for the frontend, call-graph integration tests, Cypress end to end, and Apache JMeter for fuzzing. OCR tests covered a spread of image qualities and label formats. The app ships in Docker and was deployed on Railway.",
      },
      {
        heading: "What I’d do next",
        body: "Bulk image processing is the bottleneck, and recognition would improve with a learned model on top of OCR. The bigger lesson was modular design: we could fix one subsystem without breaking the others.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Everyone on a project except Perdices, as "A, B and C", for credit lines. */
export function teammates(slug: string): string | null {
  const p = projects.find((x) => x.slug === slug);
  const names = (p?.team ?? []).map((m) => m.name).filter((n) => !/Perdices/.test(n));
  if (!names.length) return p?.teamNote ?? null;
  return names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
