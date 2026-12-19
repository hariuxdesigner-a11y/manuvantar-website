import type { Metadata } from "next";
import { site } from "@/content/site";
import { groups, servicesInGroup, orderedServices } from "@/lib/content";
import type { Faq } from "@/content/types";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const url = absoluteUrl(path);
  // Branded share card: page title (without the site suffix) plus a section label.
  const section = path.startsWith("/services/") ? "Service" : path.startsWith("/industries/") ? "Industry" : path.startsWith("/insights/") ? "Insight" : "Manuvantar Technologies";
  const cardTitle = title.split(/ [|–—] /)[0];
  const image = { url: `/og?t=${encodeURIComponent(cardTitle)}&e=${encodeURIComponent(section)}`, width: 1200, height: 630, alt: cardTitle };
  return {
    title: { absolute: title },
    description,
    keywords,
    // The Markdown version (for AI agents) is advertised next to the canonical HTML page.
    alternates: { canonical: url, ...(hasMarkdown(path) ? { types: { "text/markdown": `/md${path === "/" ? "" : path}` } } : {}) },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type,
      images: [image],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

const hasMarkdown = (path: string) =>
  ["/", "/services", "/industries", "/about", "/contact", "/insights"].includes(path) ||
  /^\/(services|industries|insights)\/[a-z0-9-]+$/.test(path);

// ── JSON-LD builders
export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: site.name,
  alternateName: [site.shortName, "Manuvantar Tech"],
  url: site.url,
  email: site.email,
  description: site.description,
  slogan: "Technology, Engineering & Digital Experiences. Connected.",
  logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
  image: absoluteUrl("/opengraph-image"),
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, areaServed: "IN", availableLanguage: ["English"] }],
  areaServed: { "@type": "Country", name: "India" },
  // Topics the company works in: helps assistants place it in the right category.
  knowsAbout: [
    ...orderedServices().map((sv) => sv.name),
    "Digital twins", "3D product animation", "Engineering simulation", "Augmented reality", "Virtual reality",
    "2D and 3D animation", "Explainer videos", "AI agents", "Intelligent automation", "3D concrete printing",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: groups.map((g) => ({
      "@type": "OfferCatalog",
      name: `${g.verb}: ${g.name}`,
      itemListElement: servicesInGroup(g.id).map((sv) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: sv.name, url: absoluteUrl(`/services/${sv.slug}`) },
      })),
    })),
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    postalCode: site.address.postalCode,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: site.url,
  name: site.name,
  publisher: { "@id": absoluteUrl("/#organization") },
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const serviceLd = (s: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  audience?: string[];
  category?: string;
  offerings?: { title: string; items: string[] }[];
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  serviceType: s.serviceType,
  description: s.description,
  url: absoluteUrl(s.path),
  provider: { "@id": absoluteUrl("/#organization") },
  areaServed: { "@type": "Country", name: "India" },
  ...(s.category ? { category: s.category } : {}),
  ...(s.audience?.length
    ? { audience: s.audience.map((a) => ({ "@type": "BusinessAudience", audienceType: a })) }
    : {}),
  ...(s.offerings?.length
    ? {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${s.name}: what is included`,
          itemListElement: s.offerings.map((o) => ({
            "@type": "OfferCatalog",
            name: o.title,
            itemListElement: o.items.map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: it } })),
          })),
        },
      }
    : {}),
});

export const aboutPageLd = () => ({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: absoluteUrl("/about"),
  name: `About ${site.name}`,
  mainEntity: { "@id": absoluteUrl("/#organization") },
});

export const faqLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const articleLd = (a: { title: string; description: string; path: string; date: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  dateModified: a.date,
  mainEntityOfPage: absoluteUrl(a.path),
  author: { "@id": absoluteUrl("/#organization") },
  publisher: { "@id": absoluteUrl("/#organization") },
});
