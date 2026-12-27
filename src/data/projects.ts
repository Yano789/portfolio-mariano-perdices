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
      "Paytient listens to a doctor’s consultation, writes it up as a structured medical report and lets the patient ask questions about their own case. The team built it for the NUS-Guru Generative AI Challenge 2025.",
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
          "Deepgram’s speech-to-text API takes notes during the consultation, so the doctor’s hands stay free.",
          "DeepSeek v3, a large language model reached through OpenRouter, turns the transcript into a structured report.",
          "A chatbot answers each patient’s questions using that patient’s own record.",
        ],
      },
      {
        heading: "My part",
        body: "I built the chatbot and the summarizer. That meant writing the prompts that keep the model’s answers cautious, and deciding how each generated report is laid out.",
      },
      {
        heading: "Stack",
        list: ["React with Vite", "Express.js", "OpenRouter (DeepSeek v3)", "Deepgram SDK", "PyAudio for capture"],
      },
      {
        heading: "What was hard",
        list: [
          "Getting audio buffering smooth enough for live transcription.",
          "Writing prompts that kept the model accurate on medicine without claiming more than it knew.",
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
      "A model that predicts a country’s Food Security Index score from more than 20 economic, farming and health indicators, and shows which ones carry the most weight.",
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
        body: "We merged World Bank, FAO and Economist Impact data on 187 countries over 20 years, then built three models, each given more indicators than the last.",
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
          "Agricultural spending and food security don’t rise in a straight line together.",
          "The strongest drivers differ by region, so a policy that works in one place may fail in another.",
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
      "An Android app that puts SUTD students’ events, calendar and weekly timetable in one place and flags clashes. Its chatbot, Kai, changes your schedule when you ask in plain language. It won a Singtel Honourable Mention.",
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
        body: "SUTD’s class schedules, campus events and fifth-row (co-curricular) activities all sit on different platforms. Kairo pulls them into one app and syncs the class timetable automatically, so students no longer hop between sites.",
      },
      {
        heading: "Features",
        list: [
          "Discovery feed of campus and club events, with filters.",
          "Monthly calendar with colour-coded activity.",
          "Weekly timetable with custom events and clash detection.",
          "Kai, a chatbot that adds things to your schedule for you. It runs on the DeepSeek language model through OpenRouter.",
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
          "Weighing what we could build against what students would actually use.",
          "Splitting the app into separate modules, so a new feature didn’t mean rewriting old code.",
        ],
      },
      {
        heading: "Recognition",
        body: "Kairo won an Honourable Mention in Singtel’s Information Systems and Programming Award, presented through SUTD in June 2025.",
      },
    ],
  },
  {
    slug: "glamscan",
    title: "GlamScan",
    year: "2026",
    myRole: "Backend developer",
    summary:
      "Image search for make-up. Upload a photo of a product and GlamScan names the type, then finds similar-looking products and ranks them by how close the shade is.",
    tags: ["CLIP", "FAISS", "Computer vision", "Python"],
    link: { label: "Source on GitHub", href: "https://github.com/Yano789/GlamScan" },
    teamNote: "my IE University groupmates",
    sections: [
      {
        heading: "My part",
        body: "I built the backend.",
      },
      {
        heading: "How it works",
        list: [
          "CLIP ViT-L-14, a model trained on images and text, turns the photo into numbers and names the product type (lipstick, blush, foundation) with no extra training.",
          "It picks out the product’s main colour, so items in a similar shade rank higher.",
          "A FAISS search index over 1,500+ products returns the closest matches of the same type.",
          "On a GPU it uses half-precision maths (fp16), which makes the model run roughly 2 to 3 times faster.",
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
      "Four students valued Sembcorp Industries (SGX: U96), wrote a research report and made the contrarian case to SELL. The team reached the Singapore national finals.",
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
        body: "From October 2023 to February 2024 we built a financial model of Sembcorp Industries from scratch and wrote a full research report. Our call was SELL, against the market’s view. It won SUTD’s internal round, and we went on to represent the university at the CFA Society Singapore national finals.",
      },
      {
        heading: "How we prepared",
        body: "Most of the work happened around the whiteboards in SUTD’s Data Analytics lab. Our faculty advisor, Douglas Streeter Rolph, coached us on valuation and on presenting research as a clear story. Our industry mentor, Melvin (TJ) Tan, pushed us to question our own analysis and showed us how far we still had to go.",
      },
    ],
  },
  {
    slug: "im-connected",
    title: "IM-CONNECTED",
    year: "2025",
    myRole: "Medicine scanner lead",
    summary:
      "A web app for caregivers, made for Lions Befrienders in SUTD’s Elements of Software Construction course. It has a multilingual forum, a scanner that reads medicine labels from a photo and an AI chatbot.",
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
          "Medicine scanner and logger: photograph a label and the app identifies the drug and records it.",
          "AI chatbot with memory of past conversations, built on OpenAI’s Assistants API, that can also summarise forum threads.",
        ],
      },
      {
        heading: "My part: the medicine scanner",
        body: "I owned the part that identifies medication. Each photo is cleaned up six different ways before Tesseract, an open-source text reader, scans it, so labels still read correctly in poor light or at odd angles. The app then checks the text against four drug databases in turn: FDA, NIH, RxNav and OpenFDA. If none of them knows the drug, it asks OpenAI.",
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
        body: "We used Jest for the backend, Vitest and React Testing Library for the frontend, integration tests that followed the call graph, Cypress for full user flows and Apache JMeter for fuzzing. OCR tests covered a spread of image qualities and label formats. The app ships in Docker and was deployed on Railway.",
      },
      {
        heading: "What I’d do next",
        body: "Processing many images at once is the slowest step, and a trained recognition model on top of OCR would improve accuracy. The main lesson was about modular design. Because the parts were separate, we could fix one without breaking the others.",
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
