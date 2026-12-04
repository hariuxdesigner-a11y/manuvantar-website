import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manuvantar Technologies",
    short_name: "Manuvantar",
    description: "Technology, engineering and digital experiences, connected.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f3ef",
    theme_color: "#003b89",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
