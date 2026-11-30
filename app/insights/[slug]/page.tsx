import Link from "next/link";
import { ServiceVideoPlayer } from "@/components/ServiceVideoPlayer";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/content/insights";
import { getService, getIndustry } from "@/lib/content";
import { pageMetadata, articleLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return pageMetadata({ title: a.seoTitle ?? (a.title.length > 48 ? a.title : `${a.title} | Manuvantar`), description: a.description, path: `/insights/${a.slug}`, type: "article", publishedTime: a.date });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <JsonLd data={articleLd({ title: a.title, description: a.description, path: `/insights/${a.slug}`, date: a.date })} />
      <article className="shell pb-24 pt-36 md:pt-44">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: a.category, path: `/insights/${a.slug}` }]} />
        <header className="grid-12 mt-10 gap-y-6">
          <h1 className="t-h1 col-span-12 lg:col-span-10">{a.title}</h1>
          <p className="t-lead col-span-12 text-ink-2 lg:col-span-7">{a.description}</p>
          <p className="t-label col-span-12 text-muted">
            By the Manuvantar Technologies team · <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time> · {a.readingMinutes} min read
          </p>
        </header>
        <div className="grid-12 mt-16 gap-y-12 border-t border-line pt-8">
          <aside className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28 space-y-8">
              <div>
                <p className="t-label text-muted">Related services</p>
                <ul className="mt-3 space-y-1.5">
                  {a.services.map((s) => (<li key={s}><Link href={`/services/${s}`} className="ulink">{getService(s)?.name}</Link></li>))}
                </ul>
              </div>
              <div>
                <p className="t-label text-muted">Industries</p>
                <ul className="mt-3 space-y-1.5">
                  {a.industries.map((i) => (<li key={i}><Link href={`/industries/${i}`} className="ulink">{getIndustry(i)?.name}</Link></li>))}
                </ul>
              </div>
            </div>
          </aside>
          <div className="prose-m col-span-12 max-w-[68ch] lg:col-span-7 lg:col-start-5">
            {a.body.map((b, i) =>
              b.type === "p" ? <p key={i}>{b.text}</p> : b.type === "h2" ? <h2 key={i}>{b.text}</h2> : (
                <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
              ),
            )}
            {(() => {
              const rel = a.services.map((x) => getService(x)).find((x) => x?.video);
              return rel?.video ? (
                <div className="not-prose mt-16 border-t border-line pt-8">
                  <p className="t-label mb-4 text-muted">Watch: {rel.name} in {rel.video.durationLabel}</p>
                  <ServiceVideoPlayer video={rel.video} showTranscript={false} label="Watch the explainer" />
                </div>
              ) : null;
            })()}
          </div>
        </div>
      </article>
      <CtaBand heading="Want to explore this for your organisation?" text="Tell us about your requirement and we'll suggest a practical starting point." />
    </>
  );
}
