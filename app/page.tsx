import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play, MessageCircle } from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Plate } from "@/components/Plate";
import { Reveal, LineReveal } from "@/components/Reveal";
import { SectionHead, CtaBand } from "@/components/ui";
import { CapabilityExplorer } from "@/components/CapabilityExplorer";
import { CapabilityNetwork } from "@/components/CapabilityNetwork";
import { ScrollPath } from "@/components/ScrollPath";
import { ScrollMarquee } from "@/components/ScrollMarquee";
import { CountUp } from "@/components/CountUp";
import { Parallax } from "@/components/Parallax";
import { ProcessLine } from "@/components/ProcessLine";
import { VideoShowcase } from "@/components/VideoShowcase";
import { groups, industries, services, servicesInGroup, featuredConnections, industriesForService, orderedServices, getGroup } from "@/lib/content";
import { publishedProjects } from "@/content/work";
import { articles } from "@/content/insights";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  title: "Manuvantar Technologies | Technology & Engineering Solutions",
  description:
    "Branding, video, 3D animation, AR/VR, engineering, websites, applications, AI agents and digital twins, brought together by Manuvantar Technologies.",
  path: "/",
  keywords: ["technology solutions company", "digital solutions company", "engineering and technology services", "integrated technology solutions"],
});

const approach = [
  { n: "01", t: "Understand", d: "Identify business needs, objectives and challenges." },
  { n: "02", t: "Define", d: "Establish the right approach, technology and solution direction." },
  { n: "03", t: "Develop", d: "Design, build and implement the required solution." },
  { n: "04", t: "Support", d: "Maintain, enhance and support solutions as requirements evolve." },
];

export default function Home() {
  const featured = featuredConnections().slice(0, 3);
  const withVideo = orderedServices().filter((s) => s.video);
  const showcase = withVideo.map((s) => ({ slug: s.slug, name: s.shortName, group: `${getGroup(s.group).index} / ${getGroup(s.group).verb}`, video: s.video! }));
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Manuvantar Technologies services",
            itemListElement: orderedServices().map((sv, n) => ({
              "@type": "ListItem",
              position: n + 1,
              name: sv.name,
              url: absoluteUrl(`/services/${sv.slug}`),
            })),
          },
        ]}
      />
      {/* ── HERO */}
      <section className="relative min-h-[100svh] overflow-hidden pt-[4.5rem]">
        <HeroCanvas className="absolute right-[-30%] top-[4%] h-[60vh] w-[110vw] opacity-30 md:right-[-6%] md:top-[6%] md:h-[88vh] md:w-[62vw]" />
        <div className="shell relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between pb-10 pt-10 md:pt-16">
          <div className="t-label flex justify-between text-muted">
            <span>Manuvantar Technologies</span>
            <span className="hidden sm:inline">Hyderabad, India</span>
          </div>
          <div>
            <LineReveal
              as="h1"
              className="t-display max-w-[14ch]"
              lines={["Technology,", "Engineering &", "Digital Experiences.", "Connected."]}
              accentLast
            />
            <div className="grid-12 mt-10 gap-y-8 md:mt-14">
              <div className="col-span-12 md:col-span-6 lg:col-span-5">
                <p className="t-lead text-ink-2">
                  Manuvantar Technologies brings together digital solutions, engineering expertise, visualisation and intelligent technologies to help businesses develop products, communicate ideas and transform the way they work.
                </p>
                <a href="#see-it" className="group mt-6 inline-flex items-center gap-3 text-sm font-medium text-accent">
                  <span className="grid size-9 place-items-center rounded-full border border-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-paper">
                    <Play size={14} className="ml-0.5 fill-current" />
                  </span>
                  <span className="ulink">See any service explained in a minute</span>
                </a>
              </div>
              <Reveal className="col-span-12 flex flex-wrap items-end gap-3 md:col-span-6 md:justify-end lg:col-span-7" delay={0.15}>
                <Link href="/services" className="btn btn-ink">Explore Our Services <ArrowRight size={16} className="arrow" /></Link>
                <Link href="/contact" className="btn btn-line">Discuss Your Project</Link>
                <a href="#what-we-do-h" className="group relative ml-2 hidden size-28 place-items-center lg:grid" aria-label="Scroll to services">
                  <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full" aria-hidden>
                    <defs><path id="badge-c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                    <text fill="var(--color-accent)" style={{ font: "500 8.6px var(--font-mono)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                      <textPath href="#badge-c" textLength="236" lengthAdjust="spacing">What we do · What we do · What we do ·</textPath>
                    </text>
                  </svg>
                  <span className="grid size-12 place-items-center rounded-full bg-accent text-paper transition-transform duration-500 group-hover:rotate-90">
                    <ArrowRight size={18} className="rotate-90" />
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
          <nav aria-label="Capability groups" className="mt-14 grid grid-cols-2 border-t border-line sm:grid-cols-3 md:grid-cols-5">
            {groups.map((g) => (
              <Link key={g.id} href={`#${g.id}`} className="group border-b border-line py-4 pr-4 md:border-b-0">
                <span className="t-label text-muted">{g.index}</span>
                <span className="mt-1 block text-lg tracking-tight group-hover:text-accent">{g.verb}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <ScrollMarquee
        words={["Communicate", "Visualise", "Engineer", "Build & Automate", "Construct"]}
        className="border-y border-line py-6 text-[clamp(3rem,9vw,8.5rem)] font-medium leading-none tracking-[-0.045em] text-accent"
      />

      {/* ── INTRO, with a line that draws as you scroll */}
      <section className="relative overflow-hidden">
        <ScrollPath className="opacity-[0.16] md:opacity-25" />
        <div className="shell relative py-28 md:py-40">
        <SectionHead
          label="Who we are"
          title={["One Partner.", "Multiple Capabilities.", "Connected Solutions."]}
          intro={
            <>
              <p>
                From branding and digital communication to engineering, software development, AI agents, automation and digital twins, Manuvantar Technologies offers a broad range of services that support businesses at different stages of their digital and operational journey.
              </p>
              <p className="mt-5 text-muted">
                We bring different capabilities together to address business requirements, simplify complex ideas and create practical solutions across industries.
              </p>
            </>
          }
        />
        {/* Infographic: the shape of the offer, counted from the site's own content */}
        <dl className="mt-20 grid grid-cols-2 border-t border-ink md:mt-28 md:grid-cols-4">
          {[
            { n: groups.length, l: "Capability groups", s: "Communicate · Visualise · Engineer · Build · Construct" },
            { n: services.length, l: "Integrated services", s: "From branding to digital twins" },
            { n: industries.length, l: "Industries covered", s: "From pharma to aviation" },
            { n: withVideo.length, l: "One-minute explainers", s: "One for every service, with captions" },
          ].map((f, i) => (
            <Reveal key={f.l} delay={i * 0.08} className={`border-line py-8 pr-4 ${i % 2 ? "pl-4 md:pl-6" : ""} ${i > 0 ? "md:border-l md:pl-6" : ""} ${i === 1 ? "border-l" : ""} ${i === 3 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""}`}>
              <dt className="sr-only">{f.l}</dt>
              <dd className="text-[clamp(3.5rem,8vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.05em] text-accent tabular-nums">
                <CountUp to={f.n} />
              </dd>
              <dd className="mt-4 text-lg tracking-tight">{f.l}</dd>
              <dd className="mt-1 text-sm text-muted">{f.s}</dd>
            </Reveal>
          ))}
        </dl>
        </div>
      </section>

      {/* ── WHAT WE DO: the centre of the site */}
      <section id="what-we-do-h" className="scroll-mt-16 border-t border-line bg-paper" aria-label="What we do">
        <div className="shell pt-24 md:pt-32">
          <div className="grid-12 gap-y-6">
            <p className="t-label col-span-12 flex items-center gap-2 text-muted md:col-span-3">
              <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden />
              Services
            </p>
            <div className="col-span-12 md:col-span-9">
              <LineReveal as="h2" className="t-display scroll-mt-24 text-accent" lines={["What We Do"]} />
              <Reveal delay={0.1}>
                <p className="t-lead mt-6 max-w-2xl text-ink-2">
                  Explore our integrated services across design, digital media, engineering, software development and emerging technologies, organised into five capability groups.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="mt-20">
          {groups.map((g) => {
            const list = servicesInGroup(g.id);
            return (
              <div key={g.id} id={g.id} className="scroll-mt-24 border-t border-line">
                <div className="shell grid-12 gap-y-10 py-16 md:py-24">
                  <div className="col-span-12 lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                      <Reveal>
                        <p className="t-label text-muted">{g.index} / {String(groups.length).padStart(2, "0")}</p>
                        <h3 className="t-h2 mt-4">{g.verb}</h3>
                        <p className="mt-2 text-lg tracking-tight text-muted">{g.name}</p>
                        <p className="mt-6 max-w-sm text-ink-2">{g.summary}</p>

                      </Reveal>
                    </div>
                  </div>
                  <ul className="col-span-12 lg:col-span-8">
                    {list.map((s, i) => {
                      const count = industriesForService(s.slug).length;
                      return (
                        <Reveal as="li" key={s.slug} delay={i * 0.06}>
                          <Link href={`/services/${s.slug}`} className="group grid grid-cols-12 gap-x-4 gap-y-4 border-t border-line py-8 first:border-t-0 md:py-10">
                            <div className="col-span-12 md:col-span-7">
                              <h4 className="t-h3 transition-colors duration-300 group-hover:text-accent">{s.name}</h4>
                              <p className="mt-3 max-w-lg text-ink-2">{s.card}</p>
                              <p className="t-label mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted">
                                <span>Applied in {count} industries</span>
                                {s.video && (
                                  <span className="inline-flex items-center gap-1.5 text-accent">
                                    <Play size={10} className="fill-current" aria-hidden /> {s.video.durationLabel} explainer
                                  </span>
                                )}
                              </p>
                            </div>
                            <div className="col-span-12 md:col-span-5">
                              <div className="relative">
                                <Parallax amount={18} className="border border-line">
                                  <Plate visual={s.visual} tone="paper" className="aspect-[16/10] w-full" alt="" />
                                </Parallax>
                                <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-accent text-paper transition-transform duration-500 group-hover:rotate-45">
                                  <ArrowUpRight size={18} />
                                </span>
                              </div>
                            </div>
                          </Link>
                        </Reveal>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SEE IT IN A MINUTE: every service, explained on video */}
      <section id="see-it" className="scroll-mt-16 border-t border-line" aria-labelledby="see-it-h">
        <div className="shell py-24 md:py-32">
          <div className="grid-12 gap-y-6">
            <p className="t-label col-span-12 flex items-center gap-2 text-muted md:col-span-3">
              <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden />
              Watch
            </p>
            <div className="col-span-12 md:col-span-9">
              <h2 id="see-it-h" className="t-h1">See it in a minute.</h2>
              <p className="t-lead mt-6 max-w-2xl text-ink-2">
                Every service has a short explainer with captions. Pick one and watch it here, then explore the full page.
              </p>
            </div>
          </div>
          <div className="mt-14">
            <VideoShowcase items={showcase} />
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES IN PRACTICE: service → industry */}
      <section className="bg-night text-paper" aria-labelledby="in-practice">
        <div className="shell py-24 md:py-36">
          <div className="grid-12 gap-y-6">
            <p className="t-label col-span-12 text-sky md:col-span-3">How it connects</p>
            <div className="col-span-12 md:col-span-9">
              <LineReveal as="h2" className="t-h1" lines={["Where services", "meet industries."]} />
              <Reveal delay={0.1}>
                <p className="t-lead mt-6 max-w-2xl text-paper/70">
                  Five capability groups, twelve services and eleven industries, connected only where there is a practical use case.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="mt-12 hidden md:block lg:-mx-10">
            <CapabilityNetwork />
          </div>
          <p className="t-label mt-20 text-paper/50">Examples in practice</p>
          <ul className="mt-6 grid gap-px bg-night-line md:grid-cols-2 xl:grid-cols-3">
            {featured.map((c, i) => (
              <Reveal as="li" key={c.service + c.industry} delay={(i % 3) * 0.06} className="bg-night">
                <article className="flex h-full flex-col p-6 md:p-8">
                  <Plate visual={c.visual ?? c.serviceData.visual} tone="dark" className="aspect-[16/9] w-full" alt="" />
                  <p className="t-label mt-6 flex flex-wrap items-center gap-2 text-paper/60">
                    <Link href={`/services/${c.service}`} className="ulink hover:text-paper">{c.serviceData.shortName}</Link>
                    <ArrowRight size={12} className="text-sky" aria-hidden />
                    <Link href={`/industries/${c.industry}`} className="ulink hover:text-paper">{c.industryData.shortName}</Link>
                  </p>
                  <h3 className="mt-3 text-2xl tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-paper/70">{c.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── INDUSTRIES */}
      <section className="shell py-24 md:py-36" aria-labelledby="industries-h">
        <SectionHead
          label="Industries"
          title={["Technology Solutions", "Across Industries"]}
          intro="Different industries face different challenges. We bring together relevant technology, engineering and digital capabilities to address the specific needs of each sector. Choose a sector to see which services apply."
        />
        <div className="mt-16">
          <CapabilityExplorer />
        </div>
        <ul className="mt-20 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <li key={ind.slug} className="bg-paper">
              <Link href={`/industries/${ind.slug}`} className="group flex h-full flex-col justify-between gap-10 p-5 transition-colors duration-300 hover:bg-accent hover:text-paper">
                <span className="t-label text-muted group-hover:text-paper/60">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-tight tracking-tight">{ind.name}</span>
              </Link>
            </li>
          ))}
          <li className="col-span-1 bg-accent text-paper md:col-span-1">
            <Link href="/contact" className="group flex h-full flex-col justify-between gap-10 p-5">
              <MessageCircle size={18} className="text-sky" aria-hidden />
              <span className="text-lg leading-tight tracking-tight">
                Don&apos;t see your sector?{" "}
                <span className="inline-flex items-center gap-1 text-sky group-hover:text-paper">Ask us <ArrowRight size={14} className="arrow" /></span>
              </span>
            </Link>
          </li>
        </ul>
      </section>

      {/* ── APPROACH */}
      <section className="border-t border-line bg-paper-2" aria-labelledby="approach-h">
        <div className="shell py-24 md:py-36">
          <SectionHead
            label="Our approach"
            title={["From Concept to", "Implementation.", "And Beyond."]}
            intro="Every requirement begins with understanding the business objective. We work across planning, design, development, visualisation and ongoing support to help turn requirements into practical outcomes."
          />
          <ProcessLine steps={approach} />
        </div>
      </section>

      {/* ── OUR WORK (appears once case studies are published) */}
      {publishedProjects.length > 0 && (
      <section className="shell py-24 md:py-36" aria-labelledby="work-h">
        <SectionHead
          label="Our work"
          title={["Ideas in Action.", "Solutions in Practice."]}
          intro="Explore selected projects that demonstrate our work across digital communication, visualisation, engineering and technology."
        />
        {publishedProjects.length > 0 ? (
          <ul className="mt-16 grid gap-10 md:grid-cols-2">
            {publishedProjects.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group block">
                  <Plate visual="wireframe" src={p.cover} video={p.video} alt={p.title} className="aspect-[4/3] w-full" />
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
                    <h3 className="text-2xl tracking-tight group-hover:text-accent">{p.title}</h3>
                    <span className="t-label text-muted">{p.year}</span>
                  </div>
                  <p className="mt-3 text-ink-2">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
      )}

      {/* ── INSIGHTS */}
      <section className="border-t border-line" aria-labelledby="insights-h">
        <div className="shell py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="insights-h" className="t-h2">Insights</h2>
            <Link href="/insights" className="ulink text-sm">All insights →</Link>
          </div>
          <ul className="mt-12 grid gap-px border-y border-line bg-line md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <li key={a.slug} className="bg-paper">
                <Link href={`/insights/${a.slug}`} className="group flex h-full flex-col justify-between gap-10 p-6 md:p-8">
                  <span className="t-label text-muted">{a.category}</span>
                  <span>
                    <span className="block text-xl leading-snug tracking-tight group-hover:text-accent">{a.title}</span>
                    <span className="t-label mt-4 block text-muted">{a.readingMinutes} min read</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
