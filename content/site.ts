// Global company details. Only verified facts belong here.
// Source for address/email: the existing manuvantar.com contact page (Nov 2026).
export const site = {
  name: "Manuvantar Technologies",
  shortName: "Manuvantar",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manuvantar.com",
  email: "info@manuvantar.com",
  address: {
    locality: "Hyderabad",
    postalCode: "500072",
    region: "Telangana",
    country: "India",
    countryCode: "IN",
  },
  description:
    "Manuvantar Technologies is a multidisciplinary technology company delivering branding, digital media, 2D and 3D visualisation, AR and VR, engineering solutions, software, AI agents, automation and digital twins.",
  // Add verified profile URLs here; they are used in Organisation schema and the footer.
  social: [] as { label: string; href: string }[],
};

export const nav = [
  { label: "Services", href: "/services", menu: "services" as const },
  { label: "Industries", href: "/industries", menu: "industries" as const },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];
