import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/landing-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      alternates: { languages: { tr: `${SITE_URL}/`, en: `${SITE_URL}/en` } },
    },
    {
      url: `${SITE_URL}/en`,
      alternates: { languages: { tr: `${SITE_URL}/`, en: `${SITE_URL}/en` } },
    },
    { url: `${SITE_URL}/delete-account` },
  ];
}
