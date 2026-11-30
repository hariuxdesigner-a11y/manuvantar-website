import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Plate } from "@/components/Plate";
import { Reveal } from "@/components/Reveal";
import { Breadcrumbs, SectionHead, CtaBand } from "@/components/ui";
import { CapabilityMatrix } from "@/components/CapabilityMatrix";
import { JsonLd } from "@/components/JsonLd";
import { groups, servicesInGroup, industriesForService, orderedServices } from "@/lib/content";
import { pageMetadata, absoluteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services: Technology, Engineering & Digital | Manuvantar",
  description:
    "Twelve services in five groups: branding and video, animation and AR/VR, engineering and digital twins, software and AI, and 3D concrete printing.",
  path: "/services",
  keywords: ["integrated technology solutions", "engineering and technology services", "digital solutions company"],
});

export default function ServicesPage() {
  const list = orderedServices();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Manuvantar Technologies services",
          itemListElement: list.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/services/${s.slug}`), name: s.name })),
        }}
      />
      <section className="shell pb-20 pt-36 md:pt-44">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
        <div className="mt-10">
          <SectionHead
            as="h1"
            label="Services"
            title={["Integrated services.", "Five capability groups."]}
            intro="Manuvantar Technologies works across communication, visualisation, engineering and software. Our services are organised by what they help you do, so related capabilities sit together and can be combined in one project."
          />
        </div>
        <nav aria-label="Capability groups" className="mt-16 grid grid-cols-2 border-t border-line sm:grid-cols-3 md:grid-cols-5">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="group border-b border-line py-5 pr-4 md:border-b-0">
              <span className="t-label text-muted">{g.index}</span>
              <span className="mt-1 block text-xl tracking-tight group-hover:text-accent">{g.verb}</span>
              <span className="mt-1 block text-sm text-muted">{g.services.length} services</span>
            </a>
          ))}
        </nav>
      </section>

      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-20 border-t border-line ${gi % 2 ? "bg-paper-2" : ""}`} aria-labelledby={`${g.id}-h`}>
          <div className="shell grid-12 gap-y-10 py-20 md:py-28">
            <div className="col-span-12 lg:col-span-4">
              <p className="t-label text-muted">{g.index} / {g.verb}</p>
              <h2 id={`${g.id}-h`} className="t-h2 mt-4">{g.name}</h2>
              <p className="mt-5 max-w-sm text-ink-2">{g.summary}</p>
            </div>
            <ul className={`col-span-12 grid gap-6 lg:col-span-8 ${g.services.length === 3 ? "md:grid-cols-3" : g.services.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"}`}>
              {servicesInGroup(g.id).map((s, i) => (
                <Reveal as="li" key={s.slug} delay={i * 0.06}>
                  <Link href={`/services/${s.slug}`} className="group flex h-full flex-col">
                    <div className="relative">
                      <Plate visual={s.visual} tone={gi % 2 ? "paper" : "light"} className="aspect-[4/3] w-full" alt="" />
                      {s.video && (
                        <span className="t-label absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-night/90 px-3 py-1.5 text-paper">
                          <Play size={10} className="fill-current" aria-hidden /> {s.video.durationLabel} explainer
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col border-b border-line py-5">
                      <h3 className="text-xl leading-tight tracking-tight group-hover:text-accent">{s.name}</h3>
                      <p className="mt-3 flex-1 text-sm text-ink-2">{s.card}</p>
                      <p className="t-label mt-5 flex items-center justify-between text-muted">
                        <span>{industriesForService(s.slug).length} industries</span>
                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section id="capability-map" className="scroll-mt-20 border-t border-line" aria-labelledby="map-h">
        <div className="shell py-24 md:py-32">
          <SectionHead
            label="Capability map"
            title={["Services across industries"]}
            intro="Each dot is a practical use case. Select one to see how that service is applied in that industry."
          />
          <div className="mt-14">
            <CapabilityMatrix />
          </div>
        </div>
      </section>

      <CtaBand heading="Need more than one capability?" text="Many projects combine services, such as 3D models reused for animation, AR training and a digital twin. Tell us what you need to achieve." />
    </>
  );
}
