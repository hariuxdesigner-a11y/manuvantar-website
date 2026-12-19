import { pageMarkdown, markdownPaths } from "@/lib/llms";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownPaths().map((p) => ({ path: p === "/" ? [] : p.slice(1).split("/") }));
}

/** Markdown version of a page, for AI agents. Not indexed by search engines (the HTML page is canonical). */
export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params;
  const md = pageMarkdown("/" + path.join("/"));
  if (!md) return new Response("Not found", { status: 404 });
  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
