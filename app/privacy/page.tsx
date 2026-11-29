import { Breadcrumbs } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy | Manuvantar Technologies", description: "How Manuvantar Technologies handles information submitted through this website.", path: "/privacy" });

// NOTE: Have this text reviewed by your legal adviser before launch.
export default function PrivacyPage() {
  return (
    <section className="shell pb-28 pt-36 md:pt-44">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }]} />
      <h1 className="t-h1 mt-10">Privacy Policy</h1>
      <div className="prose-m mt-12 max-w-[68ch]">
        <p>This policy explains how {site.name} handles personal information submitted through this website.</p>
        <h2>Information we collect</h2>
        <p>When you use the contact form, we collect the details you provide: your name, email address, and optionally your company, phone number and message. We do not use this information for any purpose other than responding to your enquiry and related business communication.</p>
        <h2>Analytics</h2>
        <p>If analytics is enabled on this site, we use it to understand aggregate usage, such as which pages are visited. IP addresses are anonymised.</p>
        <h2>Sharing</h2>
        <p>We do not sell personal information. Information may be processed by service providers that host this website or deliver email on our behalf.</p>
        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete the personal information you have submitted by writing to <a className="ulink" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </section>
  );
}
