import type { Metadata } from "next";
import { content, type Locale } from "./landing-content";

export const SITE_URL = "https://minicik.app";

/** Metadata for one landing page. TR lives at `/`, EN at `/en`; both point at each other with hreflang. */
export function landingMetadata(locale: Locale): Metadata {
  const c = content[locale];
  const path = locale === "tr" ? "/" : "/en";
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: path,
      languages: { tr: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: c.appName,
      title: c.meta.title,
      description: c.meta.description,
      url: path,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      images: [{ url: "/app-icon.png", width: 256, height: 256, alt: c.appName }],
    },
    twitter: {
      card: "summary",
      title: c.meta.title,
      description: c.meta.description,
      images: ["/app-icon.png"],
    },
  };
}
