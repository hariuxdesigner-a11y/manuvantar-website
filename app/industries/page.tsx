import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/Plate";
import { Reveal } from "@/components/Reveal";
import { Breadcrumbs, SectionHead, CtaBand } from "@/components/ui";
import { CapabilityMatrix } from "@/components/CapabilityMatrix";
import { industries, servicesForIndustry } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries We Serve | Manuvantar Technologies",
  description:
    "Technology, visualisation, engineering and software solutions for manufacturing, pharma, real estate, healthcare, education, R&D, aviation and IT.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="shell pb-16 pt-36 md:pt-44">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }]} />
        <div className="mt-10">
          <SectionHead
            as="h1"
            label="Industries"
            title={["Technology Solutions", "Across Industries"]}
            intro="Different industries face different challenges. Each industry page shows the problems we commonly see there, and only the services with a genuine use case in that sector."
          />
        </div>
      </section>

      <section className="shell pb-24" aria-label="Industry list">
        <ul className="border-t border-line">
          {industries.map((ind, i) => {
            const groups = servicesForIndustry(ind.slug);
            const count = groups.reduce((n, g) => n + g.items.length, 0);
            return (
              <Reveal as="li" key={ind.slug} delay={Math.min(i, 3) * 0.04}>
                <Link href={`/industries/${ind.slug}`} className="group grid grid-cols-12 items-center gap-x-6 gap-y-4 border-b border-line py-8">
                  <span className="t-label col-span-2 text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-span-10 md:col-span-5">
                    <span className="t-h3 block group-hover:text-accent">{ind.name}</span>
                    <span className="mt-2 block text-ink-2">{ind.card}</span>
                  </span>
                  <span className="col-span-10 col-start-3 md:col-span-3 md:col-start-auto">
                    <span className="t-label block text-muted">{count} services</span>
                    <span className="mt-1 block text-sm text-ink-2">{groups.map((g) => g.group.verb).join(" · ")}</span>
                  </span>
                  <span className="col-span-12 hidden md:col-span-3 md:block">
                    <Plate visual={ind.visual} className="aspect-[16/9] w-full transition-[filter] duration-500 grayscale group-hover:grayscale-0" alt="" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line bg-paper-2" aria-labelledby="map-h">
        <div className="shell py-24 md:py-32">
          <SectionHead label="Capability map" title={["Which services apply where"]} intro="Select a dot to jump to that service's use case on the industry page." />
          <div className="mt-14"><CapabilityMatrix /></div>
          <Link href="/services" className="group mt-10 inline-flex items-center gap-2 text-sm font-medium">
            <span className="ulink">Browse services by capability group</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <CtaBand heading="Your sector isn't listed?" text="The same capabilities apply to many industrial and commercial organisations. Describe your requirement and we'll tell you what fits." />
    </>
  );
}
