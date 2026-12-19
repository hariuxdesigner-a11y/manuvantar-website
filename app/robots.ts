import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

/**
 * Search engines and AI assistants are welcome on every public page.
 * The AI crawlers are named explicitly (not only through "*") so the intent is
 * unambiguous to each operator and to any host-level bot filter.
 *
 * - AI search / answer indexing: OAI-SearchBot, Claude-SearchBot, PerplexityBot, DuckAssistBot, Amzn-SearchBot
 * - Fetches made when a user asks an assistant about a page: ChatGPT-User, Claude-User, Perplexity-User, MistralAI-User
 * - Model knowledge (so assistants know who Manuvantar is): GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, meta-externalagent, CCBot
 */
const aiAgents = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "Amzn-SearchBot",
  "MistralAI-User",
  "meta-externalagent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: aiAgents, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
