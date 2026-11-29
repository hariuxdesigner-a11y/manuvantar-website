import Link from "next/link";
import { Breadcrumbs, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { articles } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights: Technology Articles | Manuvantar Technologies",
  description: "Articles, technology updates and industry insights on 3D visualisation, AR/VR, AI agents, automation, digital twins and digital solutions.",
  path: "/insights",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function InsightsPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className="shell pb-28 pt-36 md:pt-44">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }]} />
      <div className="mt-10">
        <SectionHead as="h1" label="Insights" title={["Insights"]} intro="Practical articles on the technologies we work with, and how organisations can use them." />
      </div>
      <ul className="mt-16 border-t border-line">
        {sorted.map((a) => (
          <Reveal as="li" key={a.slug}>
            <Link href={`/insights/${a.slug}`} className="group grid grid-cols-12 gap-x-4 gap-y-3 border-b border-line py-8 md:py-10">
              <span className="t-label col-span-12 text-muted md:col-span-3">{a.category}<br className="hidden md:block" /><span className="md:hidden"> · </span>{fmt(a.date)}</span>
              <span className="col-span-12 md:col-span-7">
                <span className="t-h3 block group-hover:text-accent">{a.title}</span>
                <span className="mt-3 block max-w-2xl text-ink-2">{a.description}</span>
              </span>
              <span className="t-label col-span-12 text-muted md:col-span-2 md:text-right">{a.readingMinutes} min read</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
