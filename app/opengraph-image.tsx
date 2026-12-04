import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Manuvantar Technologies: Technology, Engineering & Digital Experiences. Connected.";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OgImage() {
  return renderOg({ title: "Technology, Engineering & Digital Experiences. Connected.", eyebrow: "Manuvantar Technologies · Hyderabad" });
}
