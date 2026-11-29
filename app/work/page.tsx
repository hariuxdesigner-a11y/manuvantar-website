import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, SectionHead, CtaBand } from "@/components/ui";
import { Plate } from "@/components/Plate";
import { Reveal } from "@/components/Reveal";
import { publishedProjects } from "@/content/work";
import { groups, getService, servicesInGroup } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Projects & Case Studies | Manuvantar Technologies",
  description: "Selected projects and case studies across branding, video, 3D visualisation, AR/VR, engineering, software, AI and digital twins.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="shell pb-16 pt-36 md:pt-44">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Our Work", path: "/work" }]} />
        <div className="mt-10">
          <SectionHead
            as="h1"
            label="Our work"
            title={["Ideas in Action.", "Solutions in Practice."]}
            intro="Selected projects across digital communication, visualisation, engineering and technology."
          />
        </div>
      </section>

      {publishedProjects.length > 0 ? (
        <section className="shell pb-28">
          <ul className="space-y-0 border-t border-line">
            {publishedProjects.map((p) => (
              <Reveal as="li" key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group grid-12 gap-y-6 border-b border-line py-10">
                  <div className="col-span-12 md:col-span-5">
                    <h2 className="t-h2 group-hover:text-accent">{p.title}</h2>
                    <p className="t-label mt-4 text-muted">{p.year} · {p.services.map((s) => getService(s)?.shortName).join(", ")}</p>
                    <p className="mt-4 max-w-md text-ink-2">{p.summary}</p>
                  </div>
                  <div className="col-span-12 md:col-span-7">
                    <Plate visual="wireframe" src={p.cover} video={p.video} alt={p.title} className="aspect-[16/10] w-full" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>
      ) : (
        <section className="border-t border-line" aria-labelledby="pending-h">
          <div className="shell grid-12 gap-y-10 py-20 md:py-28">
            <div className="col-span-12 lg:col-span-5">
              <h2 id="pending-h" className="t-h3">Case studies are being prepared for publication.</h2>
              <p className="mt-5 text-ink-2">
                Much of our work is for clients who review what can be shared. We add projects here once they are approved. To discuss relevant examples privately, get in touch.
              </p>
              <Link href="/contact" className="btn btn-ink mt-8">Request relevant examples</Link>
            </div>
            <ul className="col-span-12 grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {groups.map((g, i) => (
                <li key={g.id}>
                  <Link href={`/services#${g.id}`} className="group block">
                    <Plate visual={servicesInGroup(g.id)[0].visual} tone={i % 2 ? "dark" : "light"} className="aspect-[4/3] w-full" alt="" label={`${g.index} / ${g.verb}`} />
                    <p className="mt-3 flex items-center justify-between text-lg tracking-tight group-hover:text-accent">{g.name} <ArrowRight size={16} /></p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
