import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/Plate";
import { Reveal, LineReveal } from "@/components/Reveal";
import { Breadcrumbs, FaqList, CtaBand, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { industries, getIndustry, servicesForIndustry } from "@/lib/content";
import { articles } from "@/content/insights";
import { pageMetadata, faqLd, absoluteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return pageMetadata({
    title: ind.seo.title,
    description: ind.seo.description,
    path: `/industries/${ind.slug}`,
    keywords: [ind.seo.primaryKeyword, ...ind.seo.secondaryKeywords],
  });
}

export default async function IndustryPage({ params }: Props) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const grouped = servicesForIndustry(ind.slug);
  const idx = industries.findIndex((i) => i.slug === ind.slug);
  const others = [1, 2, 3].map((k) => industries[(idx + k) % industries.length]);
  const reading = articles.filter((a) => a.industries.includes(ind.slug));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: ind.h1,
            description: ind.seo.description,
            url: absoluteUrl(`/industries/${ind.slug}`),
            about: { "@type": "Thing", name: ind.name },
            mentions: grouped.flatMap((g) => g.items.map((c) => ({ "@type": "Service", name: c.serviceData.name, url: absoluteUrl(`/services/${c.service}`) }))),
          },
          faqLd(ind.faqs),
        ]}
      />

      <section className="shell pb-16 pt-36 md:pt-44">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: ind.shortName, path: `/industries/${ind.slug}` }]} />
        <div className="grid-12 mt-10 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <p className="t-label flex items-center gap-2 text-muted">
              <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden />
              Industry / {ind.name}
            </p>
            <LineReveal as="h1" className="t-h1 mt-6" lines={[ind.h1]} />
          </div>
          <div className="col-span-12 flex flex-col justify-end lg:col-span-4">
            <div>
              <p className="t-lead text-ink-2">{ind.intro}</p>
              <Link href={`/contact?industry=${ind.slug}`} className="btn btn-ink mt-8">Discuss your requirement <ArrowUpRight size={16} className="arrow" /></Link>
            </div>
          </div>
        </div>
      </section>
      <Reveal className="shell">
        <Plate visual={ind.visual} tone="dark" className="aspect-[16/9] w-full md:aspect-[21/9]" alt={`Illustration for ${ind.name}`} label={ind.name} />
      </Reveal>

      {/* At a glance: short, self-contained answers (useful to readers and to AI answer engines) */}
      <section className="shell pt-16 md:pt-20" aria-labelledby="glance-h">
        <h2 id="glance-h" className="t-label text-muted">{ind.shortName} at a glance</h2>
        <dl className="mt-6 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            { k: "What Manuvantar does here", v: ind.card },
            {
              k: "Relevant services",
              v: `${grouped.flatMap((g) => g.items.map((c) => c.serviceData.shortName)).filter((n, i, a) => a.indexOf(n) === i).join(", ").replace(/, ([^,]*)$/, " and $1")}.`,
            },
            { k: "How to start", v: "Send a short brief to info@manuvantar.com or through the contact form. You get a written scope, timeline and quote before any work begins." },
          ].map((it) => (
            <div key={it.k} className="bg-paper p-6">
              <dt className="text-sm font-medium text-ink">{it.k}</dt>
              <dd className="mt-2 text-ink-2">{it.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Challenges */}
      <section className="shell py-24 md:py-32" aria-labelledby="challenges-h">
        <div className="grid-12 gap-y-6">
          <p className="t-label col-span-12 text-muted md:col-span-3">Business challenges</p>
          <h2 id="challenges-h" className="t-h2 col-span-12 md:col-span-9">Common challenges in {ind.name}</h2>
        </div>
        <ol className={`mt-14 grid gap-px border-y border-line bg-line md:grid-cols-2 ${ind.challenges.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
          {ind.challenges.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06} className="bg-paper p-6 md:p-8">
              <span className="t-label text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-xl tracking-tight">{c.title}</h3>
              <p className="mt-3 text-ink-2">{c.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Applicable services, grouped */}
      <section className="border-t border-line bg-paper-2" aria-labelledby="services-h">
        <div className="shell py-24 md:py-32">
          <SectionHead
            label="How we help"
            title={["Relevant services", "and use cases"]}
            intro={`These are the Manuvantar services with a practical role in ${ind.name.toLowerCase()}, grouped by capability.`}
          />
          <div className="mt-16 space-y-16">
            {grouped.map(({ group, items }) => (
              <div key={group.id} className="grid-12 gap-y-6">
                <div className="col-span-12 md:col-span-3">
                  <p className="t-label text-muted">{group.index} / {group.verb}</p>
                  <Link href={`/services#${group.id}`} className="ulink mt-1 inline-block text-lg tracking-tight">{group.name}</Link>
                </div>
                <ul className="col-span-12 border-t border-line md:col-span-9">
                  {items.map((c) => (
                    <li key={c.service} id={c.service} className="scroll-mt-28 border-b border-line">
                      <Link href={`/services/${c.service}`} className="group grid grid-cols-12 gap-x-4 gap-y-2 py-7">
                        <span className="col-span-12 md:col-span-4">
                          <span className="t-label block text-accent">{c.serviceData.shortName}</span>
                        </span>
                        <span className="col-span-12 md:col-span-7">
                          <span className="block text-xl tracking-tight group-hover:text-accent md:text-2xl">{c.title}</span>
                          <span className="mt-2 block text-ink-2">{c.text}</span>
                        </span>
                        <span className="col-span-1 hidden justify-self-end md:block">
                          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line" aria-labelledby="faq-h">
        <div className="shell grid-12 gap-y-10 py-24 md:py-32">
          <div className="col-span-12 lg:col-span-4">
            <p className="t-label text-muted">FAQ</p>
            <h2 id="faq-h" className="t-h2 mt-4">Common questions</h2>
          </div>
          <div className="col-span-12 lg:col-span-8"><FaqList faqs={ind.faqs} /></div>
        </div>
      </section>

      {/* Other industries */}
      <section className="border-t border-line" aria-labelledby="other-h">
        <div className="shell py-20">
          <h2 id="other-h" className="t-label text-muted">Other industries</h2>
          <ul className="mt-6 border-t border-line">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="group flex items-baseline justify-between gap-6 border-b border-line py-5">
                  <span className="text-2xl tracking-tight group-hover:text-accent">{o.name}</span>
                  <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          {reading.length > 0 && (
            <div className="mt-12">
              <p className="t-label text-muted">Further reading</p>
              <ul className="mt-3 space-y-2">
                {reading.map((a) => (<li key={a.slug}><Link href={`/insights/${a.slug}`} className="ulink text-lg">{a.title}</Link></li>))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <CtaBand heading={ind.cta.heading} text={ind.cta.text} />
    </>
  );
}
