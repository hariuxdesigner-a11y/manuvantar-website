export type GroupId = "communicate" | "visualise" | "engineer" | "build" | "construct";

export type ServiceSlug =
  | "branding-print-digital-marketing"
  | "explainer-video-production"
  | "3d-product-animation-simulation"
  | "animated-series-films"
  | "ar-vr-development"
  | "engineering-solutions"
  | "product-development-automation"
  | "digital-twin-solutions"
  | "website-development-maintenance"
  | "application-development-maintenance"
  | "ai-agents-intelligent-automation"
  | "3d-concrete-printing";

export type IndustrySlug =
  | "information-technology"
  | "engineering-manufacturing"
  | "pharmaceuticals"
  | "real-estate-infrastructure"
  | "medical-technology-healthcare"
  | "hospitals-healthcare-institutions"
  | "education-elearning"
  | "research-development-laboratories"
  | "aviation-aerospace"
  | "media-entertainment"
  | "industrial-commercial";

export type Visual =
  | "letterforms"
  | "frames"
  | "wireframe"
  | "stereo"
  | "blueprint"
  | "layers"
  | "contour"
  | "grid"
  | "modules"
  | "nodes"
  | "molecule"
  | "architecture"
  | "printing"
  | "turnaround";

export type Seo = {
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
};

export type Faq = { q: string; a: string };

export type ServiceVideo = {
  src: string;
  poster: string;
  captions: string;
  title: string;
  description: string;
  /** ISO 8601 duration, e.g. PT1M11S */
  duration: string;
  /** Human label, e.g. 1:11 */
  durationLabel: string;
  uploadDate: string;
  transcript: string[];
};

export type Glyph =
  | "storyboard" | "layout" | "character" | "animation" | "vfx" | "compositing" | "post"
  | "concept" | "design" | "engineering" | "printer" | "reinforce" | "finish"
  | "cad" | "material" | "simulate";

export type PipelineStep = { title: string; text: string; glyph: Glyph; items?: string[] };

export type Group = {
  id: GroupId;
  index: string;
  verb: string;
  name: string;
  summary: string;
  services: ServiceSlug[];
};

export type Service = {
  slug: ServiceSlug;
  group: GroupId;
  name: string;
  shortName: string;
  card: string;
  h1: string;
  intro: string;
  why: { heading: string; body: string };
  offerings: { title: string; items: string[] }[];
  value: { title: string; text: string }[];
  /** Optional explainer video shown at the top of the service page. Files live in /public/video/<slug>/. */
  video?: ServiceVideo;
  /** Optional step-by-step production pipeline, shown as an animated infographic. */
  pipeline?: { heading: string; intro: string; steps: PipelineStep[] };
  faqs: Faq[];
  related: ServiceSlug[];
  visual: Visual;
  seo: Seo;
};

export type Industry = {
  slug: IndustrySlug;
  name: string;
  shortName: string;
  card: string;
  h1: string;
  intro: string;
  challenges: { title: string; text: string }[];
  cta: { heading: string; text: string };
  faqs: Faq[];
  visual: Visual;
  seo: Seo;
};

export type Connection = {
  service: ServiceSlug;
  industry: IndustrySlug;
  title: string;
  text: string;
  featured?: boolean;
  visual?: Visual;
};
