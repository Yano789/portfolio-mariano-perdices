// Photos from Yano's own library, approved for the site (Dec 2026).
export type PressPhoto = { src: string; w: number; h: number; alt: string; caption: string; credit?: string };

export const press: Record<string, PressPhoto> = {
  stage: {
    src: "/images/press/bands-stage-2026.jpg", w: 1050, h: 1400,
    alt: "Yano playing a red electric guitar on stage in front of a curtain",
    caption: "On stage, guitar in hand, October 2026.",
  },
  campRock: {
    src: "/images/press/bands-camp-rock-2023.jpg", w: 1280, h: 720,
    alt: "Two guitarists performing on a stage with red curtains",
    caption: "Camp Rock with the SUTD Bands Club, September 2023.",
  },
  team: {
    src: "/images/press/volleyball-team-2026.jpg", w: 1280, h: 960,
    alt: "The SUTD volleyball squad lined up on court after a session",
    caption: "SUTD volleyball, lined up after a session, September 2026.",
  },
  serve: {
    src: "/images/press/volleyball-serve-2026.jpg", w: 1280, h: 720,
    alt: "A volleyball serve at an SUTD training session, seen from court level",
    caption: "Training night at SUTD, October 2026.",
  },
  berkeley: {
    src: "/images/press/berkeley-2024.jpg", w: 1050, h: 1400,
    alt: "Yano taking a selfie with friends on the UC Berkeley campus",
    caption: "With friends at UC Berkeley, May 2024.",
  },
  guitar: {
    src: "/images/press/guitar-shop.jpg", w: 960, h: 1280,
    alt: "Yano trying out a red electric guitar in a guitar shop",
    caption: "Trying one out, November 2026.",
  },
  headshot: {
    src: "/images/press/headshot-2022.jpg", w: 933, h: 1400,
    alt: "Portrait of Yano in a navy blazer, arms crossed",
    caption: "October 2022.",
  },
  golf: {
    src: "/images/press/golf-2024.jpg", w: 960, h: 1280,
    alt: "Yano and a friend on a golf course in San Francisco, aiming their club grips at the camera",
    caption: "A foggy round in San Francisco, June 2024.",
  },
  paref: {
    src: "/images/press/paref-recognition-2022.jpg", w: 1050, h: 1400,
    alt: "Yano wearing a medal at PAREF Springdale School's Recognition Day",
    caption: "Recognition Day at PAREF Springdale School, Cebu, June 2022.",
  },
};
