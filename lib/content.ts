import { groups } from "@/content/groups";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { connections } from "@/content/connections";
import type { GroupId, IndustrySlug, ServiceSlug } from "@/content/types";

export { groups, services, industries, connections };

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
export const getGroup = (id: GroupId) => groups.find((g) => g.id === id)!;

export const servicesInGroup = (id: GroupId) =>
  getGroup(id).services.map((slug) => getService(slug)!);

/** Industries where a service genuinely applies, with the specific use case. */
export const industriesForService = (slug: ServiceSlug) =>
  connections
    .filter((c) => c.service === slug)
    .map((c) => ({ ...c, industryData: getIndustry(c.industry)! }));

/** Services relevant to an industry, grouped by capability group in canonical order. */
export const servicesForIndustry = (slug: IndustrySlug) => {
  const list = connections
    .filter((c) => c.industry === slug)
    .map((c) => ({ ...c, serviceData: getService(c.service)! }));
  return groups
    .map((g) => ({
      group: g,
      items: g.services.flatMap((s) => list.filter((c) => c.service === s)),
    }))
    .filter((g) => g.items.length > 0);
};

export const isConnected = (s: ServiceSlug, i: IndustrySlug) =>
  connections.some((c) => c.service === s && c.industry === i);

export const featuredConnections = () =>
  connections
    .filter((c) => c.featured)
    .map((c) => ({ ...c, serviceData: getService(c.service)!, industryData: getIndustry(c.industry)! }));

/** Services in canonical group order. */
export const orderedServices = () => groups.flatMap((g) => servicesInGroup(g.id));
