import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, LineReveal } from "@/components/Reveal";
import { Breadcrumbs, SectionHead, CtaBand } from "@/components/ui";
import { Plate } from "@/components/Plate";
import { groups, servicesInGroup, industries } from "@/lib/content";
import { pageMetadata, aboutPageLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { orderedServices } from "@/lib/content";

export const metadata = pageMetadata({
  title: "About Us | Manuvantar Technologies, Hyderabad",
  description:
    "Manuvantar Technologies is a Hyderabad-based technology company bringing together branding, visualisation, engineering, software, AI and digital twins.",
  path: "/about",
  keywords: ["technology solutions company", "engineering and technology services", "digital solutions company Hyderabad"],
});

const principles = [
  { t: "Understand first", d: "We start with the business objective and the people who will use the result, not with a preferred technology." },
  { t: "Practical solutions", d: "We recommend what fits the requirement, budget and timeline, including when a simpler option is the better one." },
  { t: "Quality in the detail", d: "Accurate content, careful design and maintainable code, reviewed before anything goes live." },
  { t: "Support that continues", d: "Most of what we build keeps evolving. We maintain, update and extend it as requirements change." },
];

export default function AboutPage() {
  return (
    <>
      <section className="shell pb-20 pt-36 md:pt-44">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }]} />
        <div className="mt-10">
          <SectionHead
            as="h1"
            label="About us"
            title={["Bringing Technology,", "Engineering and Digital", "Capabilities Together."]}
          />
        </div>
      </section>

      {/* Company facts: verified details only, stated the same way everywhere */}
      <section className="shell pb-16" aria-labelledby="facts-h">
        <JsonLd data={[aboutPageLd()]} />
        <h2 id="facts-h" className="t-label text-muted">Company facts</h2>
        <dl className="mt-6 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            { k: "Name", v: site.name },
            { k: "What we are", v: "A multidisciplinary technology company covering communication, visualisation, engineering, software and AI, and 3D construction printing." },
            { k: "Based in", v: `${site.address.locality}, ${site.address.region} ${site.address.postalCode}, ${site.address.country}` },
            { k: "Services", v: `${orderedServices().length} services in ${groups.length} capability groups: ${groups.map((g) => g.verb).join(", ").replace(/, ([^,]*)$/, " and $1")}.` },
            { k: "Industries", v: `${industries.length} industries, from pharmaceuticals and healthcare to aviation, education and media.` },
            { k: "Contact", v: site.email },
          ].map((it) => (
            <div key={it.k} className="bg-paper p-6">
              <dt className="text-sm font-medium text-ink">{it.k}</dt>
              <dd className="mt-2 text-ink-2">{it.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="overview" className="scroll-mt-20 border-t border-line" aria-labelledby="overview-h">
        <div className="shell grid-12 gap-y-10 py-24 md:py-32">
          <p className="t-label col-span-12 text-muted md:col-span-3">Company overview</p>
          <div className="col-span-12 md:col-span-9">
            <h2 id="overview-h" className="sr-only">Company overview</h2>
            <Reveal>
              <p className="t-h3 max-w-4xl">
                Manuvantar Technologies is a multidisciplinary technology and digital solutions company based in Hyderabad, India.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <Reveal delay={0.05}>
                <p className="t-body text-ink-2">
                  We deliver integrated services across branding, digital media, 2D and 3D visualisation, AR and VR, engineering, website and application development, AI agents, automation and digital twins.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="t-body text-ink-2">
                  Combining technology, design and engineering knowledge allows us to help businesses communicate better, visualise complex ideas, improve operations, develop products and build intelligent digital solutions, often within a single project.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-night text-paper" aria-labelledby="caps-h">
        <div className="shell py-24 md:py-32">
          <div className="grid-12 gap-y-6">
            <p className="t-label col-span-12 text-paper/50 md:col-span-3">Multidisciplinary capabilities</p>
            <LineReveal as="h2" className="t-h2 col-span-12 md:col-span-9" lines={["Five capability groups.", "One connected team."]} />
          </div>
          <ul className="mt-16 grid gap-px bg-night-line md:grid-cols-3 xl:grid-cols-5">
            {groups.map((g, i) => (
              <Reveal as="li" key={g.id} delay={i * 0.06} className="bg-night p-6 md:p-8">
                <span className="t-label text-paper/50">{g.index}</span>
                <h3 className="mt-6 text-2xl tracking-tight">{g.verb}</h3>
                <p className="mt-1 text-paper/60">{g.name}</p>
                <ul className="mt-6 space-y-2 border-t border-night-line pt-5">
                  {servicesInGroup(g.id).map((s) => (
                    <li key={s.slug}><Link href={`/services/${s.slug}`} className="ulink text-paper/85 hover:text-paper">{s.name}</Link></li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="approach" className="scroll-mt-20 shell py-24 md:py-32" aria-labelledby="approach-h">
        <SectionHead
          label="Our approach"
          title={["How we work"]}
          intro="We work across planning, design, development, visualisation and ongoing support: understand, define, develop, support."
        />
        <ul className="mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 0.06} className="border-t border-ink pt-6">
              <span className="t-label text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-6">{p.t}</h3>
              <p className="mt-3 text-ink-2">{p.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="why" className="scroll-mt-20 border-t border-line bg-paper-2" aria-labelledby="why-h">
        <div className="shell grid-12 gap-y-10 py-24 md:py-32">
          <div className="col-span-12 lg:col-span-5">
            <p className="t-label text-muted">Why Manuvantar</p>
            <h2 id="why-h" className="t-h2 mt-4">Fewer handovers. More continuity.</h2>
            <Plate visual="nodes" tone="paper" className="mt-10 hidden aspect-[4/3] w-full lg:block" alt="" />
          </div>
          <div className="col-span-12 space-y-8 lg:col-span-6 lg:col-start-7">
            {[
              ["One partner across disciplines", "When the same team handles 3D models, video, AR training and software, work is reused rather than recreated, and nothing is lost between vendors."],
              ["Technical understanding", "We work comfortably with engineering data, scientific content and software systems, so complex subjects are represented accurately."],
              ["Matched to the requirement", "We recommend only the services that fit your objective. Not every project needs every capability."],
              ["Long-term support", "Websites, applications, AI agents and digital twins are maintained and improved after launch."],
            ].map(([t, d]) => (
              <Reveal key={t} className="border-t border-line pt-6">
                <h3 className="text-xl tracking-tight">{t}</h3>
                <p className="mt-2 text-ink-2">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-24 md:py-32" aria-labelledby="ind-h">
        <div className="grid-12 gap-y-8">
          <p className="t-label col-span-12 text-muted md:col-span-3">Industries we serve</p>
          <div className="col-span-12 md:col-span-9">
            <h2 id="ind-h" className="t-h2">Across sectors</h2>
            <ul className="mt-10 flex flex-wrap gap-2">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="inline-block rounded-full border border-line-strong px-4 py-2 transition-colors hover:border-ink hover:bg-accent hover:text-paper">{i.name}</Link>
                </li>
              ))}
            </ul>
            <Link href="/industries" className="group mt-10 inline-flex items-center gap-2 text-sm font-medium">
              <span className="ulink">How our services apply to each industry</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
