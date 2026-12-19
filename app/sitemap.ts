import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services, industries } from "@/lib/content";
import { articles } from "@/content/insights";
import { publishedProjects } from "@/content/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Date of the last content update; change it when pages are edited (a build date would mark every page as new on each deploy).
  const now = new Date("2026-12-19");
  const u = (path: string, priority: number, lastModified: Date = now): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  });
  return [
    u("", 1),
    u("/services", 0.9),
    ...services.map((s) => u(`/services/${s.slug}`, 0.9)),
    u("/industries", 0.8),
    ...industries.map((i) => u(`/industries/${i.slug}`, 0.8)),
    u("/about", 0.6),
    u("/work", 0.6),
    ...publishedProjects.map((p) => u(`/work/${p.slug}`, 0.6)),
    u("/insights", 0.6),
    ...articles.map((a) => u(`/insights/${a.slug}`, 0.5, new Date(a.date))),
    u("/contact", 0.7),
    u("/privacy", 0.2),
  ];
}
