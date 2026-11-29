export type GroupId = "communicate" | "visualise" | "engineer" | "build";

export type ServiceSlug =
  | "branding-print-digital-marketing"
  | "explainer-video-production"
  | "2d-3d-animation-visualisation"
  | "ar-vr-development"
  | "engineering-solutions"
  | "product-development-automation"
  | "digital-twin-solutions"
  | "website-development-maintenance"
  | "application-development-maintenance"
  | "ai-agents-intelligent-automation";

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
  | "architecture";

export type Seo = {
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
};

export type Faq = { q: string; a: string };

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
