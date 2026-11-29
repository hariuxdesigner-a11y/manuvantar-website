import type { Group } from "./types";

// The capability groups that organise every service.
export const groups: Group[] = [
  {
    id: "communicate",
    index: "01",
    verb: "Communicate",
    name: "Brand & Communication",
    summary:
      "Identity, marketing and video that make an organisation, its products and its ideas easy to understand.",
    services: ["branding-print-digital-marketing", "explainer-video-production"],
  },
  {
    id: "visualise",
    index: "02",
    verb: "Visualise",
    name: "Animation & Immersive",
    summary:
      "Animated series and films for TV, OTT and the big screen, product animation and simulation, and AR/VR experiences.",
    services: ["animated-series-films", "3d-product-animation-simulation", "ar-vr-development"],
  },
  {
    id: "engineer",
    index: "03",
    verb: "Engineer",
    name: "Engineering & Product",
    summary:
      "Engineering support, product development and digital twins for physical products, assets and operations.",
    services: [
      "engineering-solutions",
      "product-development-automation",
      "digital-twin-solutions",
    ],
  },
  {
    id: "build",
    index: "04",
    verb: "Build & Automate",
    name: "Software, AI & Automation",
    summary:
      "Websites, business applications and AI agents that run, connect and automate the way an organisation works.",
    services: [
      "website-development-maintenance",
      "application-development-maintenance",
      "ai-agents-intelligent-automation",
    ],
  },
  {
    id: "construct",
    index: "05",
    verb: "Construct",
    name: "3D Construction Printing",
    summary:
      "3D concrete printed houses and structures, taken from the first concept through design and engineering to the actual print.",
    services: ["3d-concrete-printing"],
  },
];
