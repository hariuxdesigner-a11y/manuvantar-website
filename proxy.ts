import { NextResponse, type NextRequest } from "next/server";

/**
 * Content negotiation for AI agents: a request that asks for Markdown
 * (Accept: text/markdown, without preferring HTML) gets the page's Markdown version from /md/<path>.
 * Browsers always send text/html first, so they are never affected.
 * The Markdown response is never cached by the CDN, so it can't be served to a browser by mistake.
 */
export function proxy(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  const wantsMarkdown = /text\/markdown/i.test(accept) && !/^\s*text\/html/i.test(accept);
  if (!wantsMarkdown || req.method !== "GET") return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/md${url.pathname === "/" ? "" : url.pathname.replace(/\/+$/, "")}`;
  const res = NextResponse.rewrite(url);
  res.headers.set("Vary", "Accept");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  // Pages only: skip Next.js assets, API routes, the Markdown routes themselves and any file with an extension.
  matcher: ["/((?!_next/|api/|md/|.*\\.[a-zA-Z0-9]+$).*)"],
};
