// Photo slots. Each one is a placeholder until Yano supplies the photo.
// `shot` is the brief for the photographer; `caption` is what will print under it.
export type PhotoSlot = {
  shot: string;
  brief: string;
  caption: string;
  ratio: "portrait" | "wide" | "square";
};

export const slots = {
  headshot: {
    shot: "Headshot",
    brief: "Shoulders up, plain light background, natural light, looking at the camera.",
    caption: "Mariano “Yano” Perdices, final-year Computer Science and Design student.",
    ratio: "portrait",
  },
  innovfest: {
    shot: "FUJIFILM Innovfest",
    brief: "You and the team on stage or with the 3rd-place award at FBSG Innovfest, 2025.",
    caption: "Third place at FBSG Innovfest, December 2025.",
    ratio: "wide",
  },
  aboitiz: {
    shot: "At the desk",
    brief: "Any shot from the Aboitiz Data Innovation office, or a screen of a Gephi network graph.",
    caption: "Network graphs at Aboitiz Data Innovation, 2023.",
    ratio: "square",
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
    caption: "At the CFA Institute Research Challenge national finals, February 2024.",
    ratio: "wide",
  },
  campus: {
    shot: "SUTD campus",
    brief: "A wide shot of the SUTD campus or your residence block, ideally at dusk.",
    caption: "The SUTD campus at Upper Changi.",
    ratio: "wide",
  },
  houseGuardian: {
    shot: "House Guardian",
    brief: "You with your residents at a hall event or floor gathering.",
    caption: "A floor gathering in the SUTD residences.",
    ratio: "square",
  },
  berkeley: {
    shot: "Berkeley summer",
    brief: "You on the UC Berkeley campus, or Alcatraz from the ferry.",
    caption: "Summer field study in the Bay Area, 2024.",
    ratio: "portrait",
  },
  madrid: {
    shot: "Exchange in Madrid",
    brief: "You in Madrid or on the IE University campus during the exchange.",
    caption: "Exchange semester at IE University, spring 2026.",
    ratio: "portrait",
  },
  spike: {
    shot: "Volleyball action",
    brief: "You mid-spike or mid-serve in a match, from court level.",
    caption: "In action for SUTD at the Singapore University Games.",
    ratio: "wide",
  },
  team: {
    shot: "Volleyball team",
    brief: "The SUTD volleyball squad lined up, with you in it.",
    caption: "The SUTD Volleyball Club squad.",
    ratio: "wide",
  },
  golf: {
    shot: "Golf swing",
    brief: "Your follow-through on a course or range, shot from behind or side-on.",
    caption: "On the range with the Golf Interest Group.",
    ratio: "portrait",
  },
  stage: {
    shot: "On stage",
    brief: "You playing guitar under stage lights with the Bands Club.",
    caption: "On stage with the SUTD Bands Club.",
    ratio: "portrait",
  },
  band: {
    shot: "The band",
    brief: "The whole band after a show, instruments in hand.",
    caption: "After the set at SpringHeads.",
    ratio: "wide",
  },
  recognition: {
    shot: "Recognition Day",
    brief: "Your PAREF Springdale Recognition Day or graduation photo, medal on.",
    caption: "Recognition Day at PAREF Springdale School, Cebu, 2022.",
    ratio: "portrait",
  },
  outreach: {
    shot: "Relief drive",
    brief: "SUGBU Young Leaders packing or delivering relief buckets in Cebu.",
    caption: "Packing relief buckets with SUGBU Young Leaders, Cebu.",
    ratio: "square",
  },
  guitar: {
    shot: "The guitar",
    brief: "You holding a red electric guitar, any setting.",
    caption: "As pictured.",
    ratio: "portrait",
  },
} satisfies Record<string, PhotoSlot>;
