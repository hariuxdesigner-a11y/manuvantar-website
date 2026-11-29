import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import { Plate } from "@/components/Plate";
import { publishedProjects } from "@/content/work";
import { getService, getIndustry } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // Next requires at least one param for static export; with none published, the route 404s.
  const params = publishedProjects.map((p) => ({ slug: p.slug }));
  // Static preview export needs at least one path; it renders the 404 page.
  if (!params.length && process.env.STATIC_PREVIEW === "1") return [{ slug: "preview" }];
  return params;
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = publishedProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.title} | Manuvantar Technologies`, description: p.summary, path: `/work/${p.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = publishedProjects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="shell pb-12 pt-36 md:pt-44">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Our Work", path: "/work" }, { name: p.title, path: `/work/${p.slug}` }]} />
        <h1 className="t-h1 mt-10 max-w-5xl">{p.title}</h1>
        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
          <div><dt className="t-label text-muted">Client</dt><dd className="mt-1">{p.client}</dd></div>
          <div><dt className="t-label text-muted">Year</dt><dd className="mt-1">{p.year}</dd></div>
          <div><dt className="t-label text-muted">Services</dt><dd className="mt-1">{p.services.map((s) => (<Link key={s} href={`/services/${s}`} className="ulink block">{getService(s)?.shortName}</Link>))}</dd></div>
          <div><dt className="t-label text-muted">Industry</dt><dd className="mt-1">{p.industries.map((i) => (<Link key={i} href={`/industries/${i}`} className="ulink block">{getIndustry(i)?.shortName}</Link>))}</dd></div>
        </dl>
      </section>
      <div className="shell"><Plate visual="wireframe" src={p.cover} video={p.video} alt={p.title} className="aspect-[16/9] w-full" /></div>
      <section className="shell grid-12 gap-y-10 py-24">
        <div className="col-span-12 md:col-span-6"><h2 className="t-label text-muted">Challenge</h2><p className="t-lead mt-4">{p.challenge}</p></div>
        <div className="col-span-12 md:col-span-6"><h2 className="t-label text-muted">Approach</h2><p className="t-lead mt-4">{p.approach}</p></div>
        {p.outcome && <div className="col-span-12 md:col-span-8"><h2 className="t-label text-muted">Outcome</h2><p className="t-lead mt-4">{p.outcome}</p></div>}
      </section>
      {p.gallery && (
        <section className="shell grid gap-6 pb-24 md:grid-cols-2">
          {p.gallery.map((g) => (<Plate key={g.src} visual="wireframe" src={g.src} alt={g.alt} className="aspect-[4/3] w-full" />))}
        </section>
      )}
      <CtaBand />
    </>
  );
}
