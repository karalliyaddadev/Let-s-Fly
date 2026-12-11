import type { Metadata } from "next";
import { contact, siteUrl, socials } from "@/data/site";

/** Share card settings every page starts from. The default picture is app/opengraph-image.jpg (1200x630, the
 * Sigiriya hero photo under navy with the logo); a page with its own photo adds it with `withShareImage`. */
export const baseOpenGraph = { type: "website", siteName: "Let's Fly", locale: "en_LK" } as const;

/** Metadata for a page whose share preview should show its own photo (a package, project or visa). */
export function withShareImage(meta: Metadata, image?: string | null): Metadata {
  if (!image) return meta;
  return {
    ...meta,
    openGraph: { ...baseOpenGraph, title: meta.title as string, description: meta.description ?? undefined, images: [image] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

/** The business, for Google and AI search (schema.org TravelAgency). Only facts shown on the site. */
export const travelAgencyJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${siteUrl}/#agency`,
  name: "Let's Fly",
  alternateName: "Let's Fly.lk",
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/opengraph-image.jpg`,
  description:
    "SLTDA-registered travel agency in Rajagiriya, Sri Lanka: air tickets, holiday packages in Sri Lanka and overseas, visas, hotels, and car and bike rentals.",
  telephone: contact.phone.replace(/\s/g, ""),
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "3rd floor, No. 246/2/2, Nawala Road",
    addressLocality: "Rajagiriya",
    addressCountry: "LK",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "17:00",
  },
  areaServed: "Sri Lanka",
  sameAs: socials.map((s) => s.href).filter((h) => h.startsWith("http")),
};
