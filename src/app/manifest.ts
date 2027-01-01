import type { MetadataRoute } from "next";
import {
  getBasePath,
  SITE_DESCRIPTION,
  SITE_SHORT_TITLE,
  SITE_TITLE,
} from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const basePath = getBasePath();
  return {
    name: SITE_TITLE,
    short_name: SITE_SHORT_TITLE,
    description: SITE_DESCRIPTION,
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#FAF8F4",
    theme_color: "#FAF8F4",
    lang: "vi",
    icons: [
      {
        src: `${basePath}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: `${basePath}/apple-touch-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
