import { site } from "@/content/site";

export const dynamic = "force-static";

/**
 * Search engines and AI assistants are welcome on every public page.
 * AI crawlers are named explicitly so the intent is unambiguous to each operator and to host-level bot filters:
 * - AI search / answer indexing: OAI-SearchBot, Claude-SearchBot, PerplexityBot, DuckAssistBot, Amzn-SearchBot
 * - Fetches when a user asks an assistant about a page: ChatGPT-User, Claude-User, Perplexity-User, MistralAI-User
 * - Model knowledge (so assistants know who Manuvantar is): GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, meta-externalagent, CCBot
 * Content-Signal (contentsignals.org) states the same permissions in a machine-readable line.
 */
const aiAgents = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended", "Bingbot",
  "DuckAssistBot", "Amzn-SearchBot", "MistralAI-User", "meta-externalagent", "CCBot",
];

export function GET() {
  const group = (agents: string[]) =>
    [...agents.map((a) => `User-agent: ${a}`), "Content-Signal: search=yes, ai-input=yes, ai-train=yes", "Allow: /", "Disallow: /api/", ""].join("\n");
  const body = [
    "# Manuvantar Technologies welcomes search engines and AI assistants.",
    `# Summary for language models: ${site.url}/llms.txt`,
    "",
    group(["*"]),
    group(aiAgents),
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
