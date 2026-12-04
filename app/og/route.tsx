import { renderOg } from "@/lib/og";

export const runtime = "nodejs";

/** /og?t=Title&e=Eyebrow → branded share image for any page. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("t") || "Technology, Engineering & Digital Experiences. Connected.").slice(0, 110);
  const eyebrow = (searchParams.get("e") || "").slice(0, 48) || undefined;
  const res = await renderOg({ title, eyebrow });
  res.headers.set("Cache-Control", "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400");
  return res;
}
