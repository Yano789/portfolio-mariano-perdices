// Photo slots. Each one is a placeholder until Yano supplies the photo.
// `shot` is the brief for the photographer; `caption` is what will print under it.
// A slot with `src` prints the picture instead; `credit` names who took or published it.
export type PhotoSlot = {
  shot: string;
  brief: string;
  caption: string;
  ratio: "portrait" | "wide" | "square";
  src?: string;
  credit?: string;
  /** CSS object-position for the crop, e.g. "50% 30%". */
  focus?: string;
};

export const slots = {
  headshot: {
    shot: "Headshot",
    brief: "Shoulders up, plain light background, natural light, looking at the camera.",
    caption: "Mariano “Yano” Perdices at the Louvre, Paris.",
    ratio: "portrait",
    src: "/images/press/portrait-louvre.jpg",
    focus: "50% 45%",
  },
  innovfest: {
    shot: "FUJIFILM Innovfest",
    brief: "You and the team on stage or with the 3rd-place award at FBSG Innovfest, 2025.",
    caption: "Third place at FBSG Innovfest, December 2025. Credit to the whole digital transformation team.",
    ratio: "wide",
    src: "/images/press/innovfest-fbsg.jpg",
    focus: "50% 45%",
  },
  aboitiz: {
    shot: "At the desk",
    brief: "Any shot from the Aboitiz Data Innovation office, or a screen of a Gephi network graph.",
    caption: "With the Aboitiz Data Innovation team.",
    ratio: "square",
    src: "/images/press/aboitiz-team.jpg",
    focus: "22% 40%",
  },
  hackathon: {
    shot: "Hackathon team",
    brief: "The Paytient team at the NUS-Guru Generative AI Challenge, ideally mid-pitch.",
    caption: "Team Paytient pitching at the NUS-Guru Generative AI Challenge, 2025.",
    ratio: "wide",
  },
  cfa: {
    shot: "CFA finals",
    brief: "The CFA Research Challenge team in suits at the Singapore finals, early 2024.",
    caption: "Presenting the SELL call on Sembcorp Industries, CFA Institute Research Challenge.",
    ratio: "wide",
    src: "/images/press/cfa-sembcorp.jpg",
    focus: "50% 50%",
  },
  campus: {
    shot: "SUTD campus",
    brief: "A wide shot of the SUTD campus or your residence block, ideally at dusk.",
    caption: "The SUTD campus at Upper Changi, where the residences sit a short walk from the labs.",
    ratio: "wide",
    src: "/images/press/campus-sutd.jpg",
    credit: "SUTD",
    focus: "50% 60%",
  },
  springdale: {
    shot: "PAREF Springdale",
    brief: "The school building in Cebu.",
    caption: "PAREF Springdale School, Cebu. First of 38, class of 2022.",
    ratio: "wide",
    src: "/images/press/paref-springdale.jpg",
    credit: "PAREF Springdale",
    focus: "55% 50%",
  },
  psb: {
    shot: "PSB Academy",
    brief: "The PSB Academy campus in Singapore.",
    caption: "PSB Academy, Singapore, where the diploma ran alongside a full-time job.",
    ratio: "wide",
    src: "/images/press/psb-academy.jpg",
    credit: "PSB Academy",
  },
  houseGuardian: {
    shot: "House Guardian",
    brief: "You with your residents at a hall event or floor gathering.",
    caption: "House pride: the team with the HWE 2025 trophy in the SUTD residences.",
    ratio: "wide",
    src: "/images/press/house-trophy.jpg",
    focus: "50% 12%",
  },
  berkeley: {
    shot: "Berkeley summer",
    brief: "You on the UC Berkeley campus, or Alcatraz from the ferry.",
    caption: "Sather Tower over Memorial Glade, UC Berkeley.",
    ratio: "portrait",
    src: "/images/press/berkeley-campanile.jpg",
    credit: "UC Berkeley",
    focus: "46% 50%",
  },
  madrid: {
    shot: "Exchange in Madrid",
    brief: "You in Madrid or on the IE University campus during the exchange.",
    caption: "Between classes at IE University, Madrid.",
    ratio: "portrait",
    src: "/images/press/ie-madrid.jpg",
    credit: "IE University",
    focus: "40% 50%",
  },
  spike: {
    shot: "Volleyball action",
    brief: "You mid-spike or mid-serve in a match, from court level.",
    caption: "The SUTD men’s volleyball squad.",
    ratio: "wide",
    src: "/images/press/volleyball-men.jpg",
    focus: "50% 55%",
  },
  team: {
    shot: "Volleyball team",
    brief: "The SUTD volleyball squad lined up, with you in it.",
    caption: "The SUTD Volleyball Club.",
    ratio: "wide",
    src: "/images/press/volleyball-club.jpg",
    focus: "50% 50%",
  },
  golf: {
    shot: "Golf swing",
    brief: "Your follow-through on a course or range, shot from behind or side-on.",
    caption: "On the range with the Golf Interest Group.",
    ratio: "portrait",
    src: "/images/press/golf-drive.jpg",
    focus: "50% 40%",
  },
  putt: {
    shot: "The putt",
    brief: "On the green.",
    caption: "Lining up a putt with the Golf Interest Group.",
    ratio: "wide",
    src: "/images/press/golf-putt.jpg",
    focus: "50% 45%",
  },
  stage: {
    shot: "On stage",
    brief: "You playing guitar under stage lights with the Bands Club.",
    caption: "On stage with the SUTD Bands Club.",
    ratio: "portrait",
    src: "/images/press/bands-stage.jpg",
    focus: "62% 40%",
  },
  band: {
    shot: "The band",
    brief: "The whole band after a show, instruments in hand.",
    caption: "After the set at SpringHeads.",
    ratio: "wide",
    src: "/images/press/springheads-band.jpg",
    focus: "50% 45%",
  },
  recognition: {
    shot: "Recognition Day",
    brief: "Your PAREF Springdale Recognition Day or graduation photo, medal on.",
    caption: "Graduation day at PAREF Springdale School, Cebu, 2022.",
    ratio: "portrait",
    src: "/images/press/graduation-paref.jpg",
    focus: "50% 40%",
  },
  outreach: {
    shot: "Relief drive",
    brief: "SUGBU Young Leaders packing or delivering relief buckets in Cebu.",
    caption: "With SUGBU Young Leaders on a relief drive in Cebu.",
    ratio: "wide",
    src: "/images/press/sugbu-relief.jpg",
    focus: "50% 75%",
  },
  veil: {
    shot: "Story cover",
    brief: "Cover for Veil of Equality.",
    caption: "Cover for Veil of Equality: the library book that opens onto Khopeskia.",
    ratio: "wide",
    src: "/images/press/veil-cover.jpg",
    focus: "50% 55%",
    credit: "AI illustration, made with Canva",
  },
  guitar: {
    shot: "The guitar",
    brief: "You holding a red electric guitar, any setting.",
    caption: "As pictured: the red guitar, on stage at SpringHeads 2025.",
    ratio: "portrait",
    src: "/images/press/guitar-red.jpg",
    focus: "50% 40%",
  },
} satisfies Record<string, PhotoSlot>;
