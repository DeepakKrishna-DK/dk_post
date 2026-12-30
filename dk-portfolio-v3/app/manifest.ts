import type { MetadataRoute } from "next";
import { META_DATA, PERSONAL_INFO } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: META_DATA.title,
    short_name: PERSONAL_INFO.name,
    description: META_DATA.description,
    start_url: "/",
    display: "standalone",
    background_color: "#020408",
    theme_color: "#020408",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/port-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
