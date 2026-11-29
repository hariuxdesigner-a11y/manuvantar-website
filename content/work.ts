import type { IndustrySlug, ServiceSlug } from "./types";

export type Project = {
  slug: string;
  title: string;
  client: string; // Use a generic description ("Engineering manufacturer") if the client is confidential.
  year: string;
  services: ServiceSlug[];
  industries: IndustrySlug[];
  summary: string;
  challenge: string;
  approach: string;
  outcome?: string; // Only verified, client-approved outcomes.
  cover: string; // path under /public, e.g. /work/project-slug/cover.jpg
  video?: string; // optional short muted preview, e.g. /work/project-slug/preview.mp4
  gallery?: { src: string; alt: string }[];
  published: boolean; // Only true once the client has approved publication.
};

/**
 * Portfolio entries. Add ONLY real, client-approved projects.
 * Entries with published: false are never rendered or included in the sitemap.
 * The example below shows the expected format and stays unpublished.
 */
export const projects: Project[] = [
  {
    slug: "example-industrial-product-animation",
    title: "Example: Industrial product animation",
    client: "Example client (replace)",
    year: "2026",
    services: ["3d-product-animation-simulation"],
    industries: ["engineering-manufacturing"],
    summary: "Replace with a one-sentence description of the project.",
    challenge: "Replace with what the client needed to achieve.",
    approach: "Replace with what Manuvantar did.",
    cover: "/work/example/cover.jpg",
    published: false,
  },
];

export const publishedProjects = projects.filter((p) => p.published);
