import { Breadcrumbs } from "@/components/ui";
import { LineReveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Manuvantar Technologies | Discuss Your Project",
  description: "Contact Manuvantar Technologies in Hyderabad to discuss branding, video, 3D, AR/VR, engineering, software, AI agents or digital twin projects.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="shell pb-28 pt-36 md:pt-44">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <div className="grid-12 mt-10 gap-y-16">
        <div className="col-span-12 lg:col-span-5">
          <LineReveal as="h1" className="t-h1" lines={["Have a project", "in mind?"]} />
          <p className="t-lead mt-8 max-w-md text-ink-2">
            Tell us what you're working on. Whether it's a single video, a new application or a combination of capabilities, we'll respond with practical next steps.
          </p>
          <dl className="mt-14 space-y-8 border-t border-line pt-8">
            <div>
              <dt className="t-label text-muted">Business enquiries</dt>
              <dd className="mt-2"><a href={`mailto:${site.email}`} className="ulink text-2xl tracking-tight">{site.email}</a></dd>
            </div>
            <div>
              <dt className="t-label text-muted">Location</dt>
              <dd className="mt-2 text-lg">{site.address.locality} – {site.address.postalCode}<br />{site.address.region}, {site.address.country}</dd>
            </div>
          </dl>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
