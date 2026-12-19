/**
 * Plain-text (Markdown) summaries of the site for AI assistants and answer engines,
 * served at /llms.txt (short index) and /llms-full.txt (every service and industry in full).
 * Built only from the same content files as the pages, so nothing here is new or unverified.
 */
import { site } from "@/content/site";
import { groups, industries, getGroup, servicesInGroup, industriesForService, servicesForIndustry, orderedServices } from "@/lib/content";
import { articles } from "@/content/insights";
import { engagementSteps, commonFaqs } from "@/content/engagement";

const u = (path: string) => `${site.url}${path}`;

const about = () =>
  [
    `> ${site.description}`,
    "",
    `- Based in: ${site.address.locality}, ${site.address.region} ${site.address.postalCode}, ${site.address.country}`,
    `- Email: ${site.email}`,
    `- Website: ${site.url}`,
    `- Tagline: Technology, Engineering & Digital Experiences. Connected.`,
    `- Offer: ${orderedServices().length} services in ${groups.length} capability groups (${groups.map((g) => g.verb).join(", ")}), applied across ${industries.length} industries.`,
    `- Every service page has a one-minute explainer video with captions and a transcript.`,
  ].join("\n");


type Svc = ReturnType<typeof orderedServices>[number];
type Ind = (typeof industries)[number];

function serviceLines(s: Svc) {
  const out: string[] = [];
  const g = getGroup(s.group);
  out.push(`## ${s.name}`, "", `URL: ${u(`/services/${s.slug}`)}`, `Capability group: ${g.index} ${g.verb} (${g.name})`, "", s.intro, "");
  out.push(`### ${s.why.heading}`, "", s.why.body, "");
  out.push("### What is included", "");
  for (const o of s.offerings) out.push(`- **${o.title}:** ${o.items.join("; ")}`);
  out.push("");
  if (s.pipeline) {
    out.push(`### ${s.pipeline.heading}`, "", s.pipeline.intro, "");
    s.pipeline.steps.forEach((st, i) => out.push(`${i + 1}. **${st.title}.** ${st.text}`));
    out.push("");
  }
  out.push("### Benefits", "");
  for (const v of s.value) out.push(`- **${v.title}:** ${v.text}`);
  out.push("");
  const inds = industriesForService(s.slug);
  if (inds.length) {
    out.push("### Industries and use cases", "");
    for (const c of inds) out.push(`- **${c.industryData.name}: ${c.title}.** ${c.text}`);
    out.push("");
  }
  out.push("### Questions", "");
  for (const f of s.faqs) out.push(`**${f.q}** ${f.a}`, "");
  if (s.video) out.push(`Explainer video (${s.video.durationLabel}): ${u(s.video.src)}`, "");
    return out;
}

function industryLines(i: Ind) {
  const out: string[] = [];
    out.push(`## ${i.name}`, "", `URL: ${u(`/industries/${i.slug}`)}`, "", i.intro, "");
    out.push("### Challenges addressed", "");
    for (const c of i.challenges) out.push(`- **${c.title}:** ${c.text}`);
    out.push("", "### Relevant services", "");
    for (const grp of servicesForIndustry(i.slug))
      for (const c of grp.items) out.push(`- **${c.serviceData.name}: ${c.title}.** ${c.text}`);
    out.push("", "### Questions", "");
    for (const f of i.faqs) out.push(`**${f.q}** ${f.a}`, "");
    return out;
}

export function llmsIndex() {
  const out: string[] = [`# ${site.name}`, "", about(), ""];
  out.push(
    "Manuvantar Technologies is a multidisciplinary technology company. Its services are organised by what they help a client do, and each service page lists the industries it applies to with a specific use case.",
    "",
  );
  for (const g of groups) {
    out.push(`## ${g.index} ${g.verb}: ${g.name}`, "", g.summary, "");
    for (const s of servicesInGroup(g.id)) out.push(`- [${s.name}](${u(`/services/${s.slug}`)}): ${s.card}`);
    out.push("");
  }
  out.push("## Industries", "");
  for (const i of industries) out.push(`- [${i.name}](${u(`/industries/${i.slug}`)}): ${i.card}`);
  out.push("", "## Insights", "");
  for (const a of articles) out.push(`- [${a.title}](${u(`/insights/${a.slug}`)}): ${a.description}`);
  out.push(
    "",
    "## Company",
    "",
    `- [About Manuvantar Technologies](${u("/about")})`,
    `- [All services and the service-by-industry map](${u("/services")})`,
    `- [Contact and project enquiries](${u("/contact")}): ${site.email}`,
    "",
    "## Optional",
    "",
    `- [Full text of every service and industry page](${u("/llms-full.txt")})`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  );
  return out.join("\n");
}

export function llmsFull() {
  const out: string[] = [`# ${site.name}: full service and industry reference`, "", about(), ""];
  out.push("## How a project works", "");
  engagementSteps.forEach((s) => out.push(`${Number(s.n)}. **${s.t}.** ${s.d}`));
  out.push("");
  for (const f of commonFaqs) out.push(`**${f.q}** ${f.a}`, "");

  out.push("# Services", "");
  for (const s of orderedServices()) out.push(...serviceLines(s));
  out.push("# Industries", "");
  for (const i of industries) out.push(...industryLines(i));
  out.push("# Contact", "", `Email ${site.email} or use the enquiry form at ${u("/contact")}. ${site.name} is based in ${site.address.locality}, ${site.address.country}.`, "");
  return out.join("\n");
}

/** Paths that have a Markdown version (served at /md/<path> and to agents that ask for text/markdown). */
export function markdownPaths(): string[] {
  return [
    "/", "/services", "/industries", "/about", "/contact", "/insights",
    ...orderedServices().map((s) => `/services/${s.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
  ];
}

/** Markdown for one page of the site, or null when that page has no Markdown version. */
export function pageMarkdown(path: string): string | null {
  const p = path.replace(/\/+$/, "") || "/";
  const foot = (canonical: string) => ["", "---", `Source page: ${u(canonical)}`, `Contact: ${site.email}`, ""];
  if (p === "/") return llmsIndex();
  if (p === "/services") {
    const out = [`# Services: ${site.name}`, ""];
    for (const g of groups) {
      out.push(`## ${g.index} ${g.verb}: ${g.name}`, "", g.summary, "");
      for (const s of servicesInGroup(g.id)) out.push(`- [${s.name}](${u(`/services/${s.slug}`)}): ${s.card}`);
      out.push("");
    }
    return [...out, ...foot(p)].join("\n");
  }
  if (p === "/industries") {
    const out = [`# Industries: ${site.name}`, ""];
    for (const i of industries) out.push(`- [${i.name}](${u(`/industries/${i.slug}`)}): ${i.card}`);
    return [...out, ...foot(p)].join("\n");
  }
  if (p === "/about") {
    return [`# About ${site.name}`, "", about(), "", "## Capability groups", "", ...groups.map((g) => `- **${g.verb}: ${g.name}.** ${g.summary}`), ...foot(p)].join("\n");
  }
  if (p === "/contact") {
    const out = [`# Contact ${site.name}`, "", `Email: ${site.email}`, `Enquiry form: ${u("/contact")}`, `Location: ${site.address.locality}, ${site.address.region}, ${site.address.country}`, "", "## What happens next", ""];
    engagementSteps.forEach((s) => out.push(`${Number(s.n)}. **${s.t}.** ${s.d}`));
    return [...out, ...foot(p)].join("\n");
  }
  if (p === "/insights") {
    return [`# Insights: ${site.name}`, "", ...articles.map((a) => `- [${a.title}](${u(`/insights/${a.slug}`)}): ${a.description}`), ...foot(p)].join("\n");
  }
  const svc = orderedServices().find((s) => p === `/services/${s.slug}`);
  if (svc) return [`# ${svc.name}`, `${site.name}`, "", ...serviceLines(svc).slice(2), ...foot(p)].join("\n");
  const ind = industries.find((i) => p === `/industries/${i.slug}`);
  if (ind) return [`# ${ind.name}`, `${site.name}`, "", ...industryLines(ind).slice(2), ...foot(p)].join("\n");
  const art = articles.find((a) => p === `/insights/${a.slug}`);
  if (art) {
    const out = [`# ${art.title}`, "", `By the ${site.name} team, ${art.date}`, "", art.description, ""];
    for (const b of art.body) {
      if (b.type === "p") out.push(b.text, "");
      else if (b.type === "h2") out.push(`## ${b.text}`, "");
      else out.push(...b.items.map((it) => `- ${it}`), "");
    }
    return [...out, ...foot(p)].join("\n");
  }
  return null;
}
