import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/Plate";
import { Reveal, LineReveal } from "@/components/Reveal";
import { Breadcrumbs, FaqList, CtaBand, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { PipelineFlow } from "@/components/PipelineFlow";
import { ServiceVideoPlayer } from "@/components/ServiceVideoPlayer";
import { services, getService, getGroup, servicesInGroup, industriesForService } from "@/lib/content";
import { articles } from "@/content/insights";
import { engagementSteps, commonFaqs } from "@/content/engagement";
import { pageMetadata, serviceLd, faqLd, absoluteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({
    title: s.seo.title,
    description: s.seo.description,
    path: `/services/${s.slug}`,
    keywords: [s.seo.primaryKeyword, ...s.seo.secondaryKeywords],
  });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const g = getGroup(s.group);
  const applied = industriesForService(s.slug);
  const siblings = servicesInGroup(g.id).filter((x) => x.slug !== s.slug);
  const related = s.related.filter((r) => !siblings.some((x) => x.slug === r)).map((r) => getService(r)!);
  const reading = articles.filter((a) => a.services.includes(s.slug));

  return (
    <>
      <JsonLd
        data={[
          serviceLd({
            name: s.name,
            description: s.seo.description,
            path: `/services/${s.slug}`,
            serviceType: s.seo.primaryKeyword,
            audience: applied.map((a) => a.industryData.name),
            category: `${getGroup(s.group).verb}: ${getGroup(s.group).name}`,
            offerings: s.offerings,
          }),
          faqLd([...s.faqs, ...commonFaqs]),
          ...(s.video
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "VideoObject",
                  name: s.video.title,
                  description: s.video.description,
                  thumbnailUrl: absoluteUrl(s.video.poster),
                  contentUrl: absoluteUrl(s.video.src),
                  uploadDate: s.video.uploadDate,
                  duration: s.video.duration,
                  transcript: s.video.transcript.join(" "),
                  publisher: { "@id": absoluteUrl("/#organization") },
                },
              ]
            : []),
        ]}
      />

      {/* Hero */}
      <section className="shell pb-16 pt-36 md:pt-44">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.shortName, path: `/services/${s.slug}` },
          ]}
        />
        <div className="grid-12 mt-10 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <Link href={`/services#${g.id}`} className="t-label inline-flex items-center gap-2 text-muted hover:text-accent">
              <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden />
              {g.index} / {g.verb}: {g.name}
            </Link>
            <LineReveal as="h1" className="t-h1 mt-6" lines={[s.h1]} />
          </div>
          <div className="col-span-12 flex flex-col justify-end lg:col-span-4">
            <div>
              <p className="t-lead text-ink-2">{s.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/contact?service=${s.slug}`} className="btn btn-ink">Discuss your project <ArrowUpRight size={16} className="arrow" /></Link>
                <a href="#applied" className="btn btn-line">Industries</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="shell">
        {s.video ? (
          <ServiceVideoPlayer video={s.video} priority />
        ) : (
          <Plate visual={s.visual} className="aspect-[16/9] w-full md:aspect-[21/9]" alt={`Illustration for ${s.name}`} label={`${g.index} / ${s.shortName}`} />
        )}
      </div>

      {/* At a glance: short, self-contained answers (useful to readers and to AI answer engines) */}
      <section className="shell pt-16 md:pt-20" aria-labelledby="glance-h">
        <h2 id="glance-h" className="t-label text-muted">{s.shortName} at a glance</h2>
        <dl className="mt-6 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "What it is", v: s.card },
            {
              k: "Who it is for",
              v: applied.length
                ? `Organisations in ${applied.map((a) => a.industryData.name).join(", ").replace(/, ([^,]*)$/, " and $1")}.`
                : "Organisations of any sector with this requirement.",
            },
            { k: "What is included", v: `${s.offerings.map((o) => o.title).join(", ").replace(/, ([^,]*)$/, " and $1")}.` },
            { k: "How to start", v: `Send a short brief to ${"info@manuvantar.com"} or through the contact form. You get a written scope, timeline and quote before any work begins.` },
          ].map((it) => (
            <div key={it.k} className="bg-paper p-6">
              <dt className="text-sm font-medium text-ink">{it.k}</dt>
              <dd className="mt-2 text-ink-2">{it.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Production pipeline (animated infographic) */}
      {s.pipeline && (
        <section className="shell py-24 md:py-32" aria-labelledby="pipeline-h">
          <SectionHead label="How it's made" title={[s.pipeline.heading]} intro={s.pipeline.intro} />
          <div className="mt-16">
            <PipelineFlow steps={s.pipeline.steps} />
          </div>
        </section>
      )}

      {/* What we deliver */}
      <section className={`shell py-24 md:py-32 ${s.pipeline ? "border-t border-line" : ""}`} aria-labelledby="deliver-h">
        <div className="grid-12 gap-y-6">
          <p className="t-label col-span-12 text-muted md:col-span-3">What we deliver</p>
          <h2 id="deliver-h" className="t-h2 col-span-12 md:col-span-9">{s.name}: services included</h2>
        </div>
        <div className="mt-14 grid gap-px border-y border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {s.offerings.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.06} className="bg-paper p-6 md:p-8">
              <span className="t-label text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl tracking-tight">{o.title}</h3>
              <ul className="mt-5 space-y-2.5 text-ink-2">
                {o.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="border-t border-line bg-paper-2">
        <div className="shell grid-12 gap-y-10 py-24 md:py-32">
          <div className="col-span-12 lg:col-span-6">
            <LineReveal as="h2" className="t-h2" lines={[s.why.heading]} />
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Reveal><p className="t-lead text-ink-2">{s.why.body}</p></Reveal>
          </div>
          <ul className="col-span-12 mt-8 grid gap-10 md:grid-cols-3">
            {s.value.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.08} className="border-t border-ink pt-6">
                <h3 className="t-h3">{v.title}</h3>
                <p className="mt-3 text-ink-2">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Applied in industries */}
      <section id="applied" className="scroll-mt-20 border-t border-line" aria-labelledby="applied-h">
        <div className="shell py-24 md:py-32">
          <SectionHead
            label="Industries"
            title={["Applied across industries"]}
            intro={`${s.name} is used differently in each sector. These are the industries where it has a clear, practical role.`}
          />
          <ul className="mt-14 border-t border-line">
            {applied.map((c, i) => (
              <Reveal as="li" key={c.industry} delay={Math.min(i, 4) * 0.04}>
                <Link href={`/industries/${c.industry}#${s.slug}`} className="group grid grid-cols-12 gap-x-4 gap-y-2 border-b border-line py-7">
                  <span className="t-label col-span-12 pt-1 text-muted md:col-span-3">{c.industryData.name}</span>
                  <span className="col-span-12 md:col-span-8">
                    <span className="block text-xl tracking-tight group-hover:text-accent md:text-2xl">{c.title}</span>
                    <span className="mt-2 block max-w-2xl text-ink-2">{c.text}</span>
                  </span>
                  <span className="col-span-1 hidden justify-self-end pt-1 md:block">
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Working together */}
      <section className="border-t border-line" aria-labelledby="together-h">
        <div className="shell py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="t-label text-muted">Working together</p>
              <h2 id="together-h" className="t-h2 mt-4">How a {s.shortName} project runs</h2>
            </div>
            <Link href={`/contact?service=${s.slug}`} className="btn btn-ink">Start with a short brief <ArrowRight size={16} className="arrow" /></Link>
          </div>
          <ol className="mt-14 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((st, i) => (
              <Reveal as="li" key={st.n} delay={i * 0.06} className="bg-paper p-6 md:p-8">
                <span className="grid size-10 place-items-center rounded-full bg-accent-soft font-mono text-sm text-accent">{st.n}</span>
                <h3 className="mt-6 text-xl tracking-tight">{st.t}</h3>
                <p className="mt-3 text-ink-2">{st.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line" aria-labelledby="faq-h">
        <div className="shell grid-12 gap-y-10 py-24 md:py-32">
          <div className="col-span-12 lg:col-span-4">
            <p className="t-label text-muted">FAQ</p>
            <h2 id="faq-h" className="t-h2 mt-4">Questions about {s.shortName}</h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList faqs={[...s.faqs, ...commonFaqs]} />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-line bg-paper-2" aria-labelledby="related-h">
        <div className="shell py-24 md:py-28">
          <h2 id="related-h" className="t-label text-muted">
            {siblings.length ? `Also in ${g.name}` : "Related services"}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {[...siblings, ...related].slice(0, 3).map((r) => (
              <li key={r.slug}>
                <Link href={`/services/${r.slug}`} className="group block">
                  <Plate visual={r.visual} tone="paper" className="aspect-[16/10] w-full" alt="" />
                  <p className="mt-4 text-xl tracking-tight group-hover:text-accent">{r.name}</p>
                  <p className="mt-2 text-sm text-ink-2">{r.card}</p>
                </Link>
              </li>
            ))}
          </ul>
          {reading.length > 0 && (
            <div className="mt-16 border-t border-line pt-6">
              <p className="t-label text-muted">Further reading</p>
              <ul className="mt-4 space-y-2">
                {reading.map((a) => (
                  <li key={a.slug}><Link href={`/insights/${a.slug}`} className="ulink text-lg">{a.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <CtaBand heading={`Planning a project involving ${s.shortName}?`} />
    </>
  );
}
