import type { Metadata } from "next";

import { site, fullAddress } from "@/content/site";
import type { FaqItem, Service } from "@/content/types";

export const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || site.url
).replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  if (path === "/") return `${baseUrl}/`;
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

const ogImage = {
  url: `${baseUrl}/og-image.png`,
  width: 1200,
  height: 630,
  alt: `${site.name}, asesoría jurídica y gestoría en ${site.address.city}`,
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** En la home el nombre de marca va delante del título. */
  inverted?: boolean;
};

export function createMetadata({
  title,
  description,
  path,
  inverted = false,
}: PageMeta): Metadata {
  const fullTitle = inverted
    ? `${site.name} — ${title}`
    : `${title} — ${site.name}`;
  return {
    title: inverted ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export function serviceMetadata(service: Service): Metadata {
  return createMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/servicios/${service.slug}/`,
  });
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": `${baseUrl}/#organization`,
  name: site.name,
  description: site.description,
  url: `${baseUrl}/`,
  image: ogImage.url,
  email: site.email,
  telephone: site.phone,
  areaServed: site.serviceArea.map((area) => ({
    "@type": "AdministrativeArea",
    name: area,
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.province,
    postalCode: site.address.postalCode,
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  openingHoursSpecification: site.openingHours.map((entry) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: entry.days,
    opens: entry.opens,
    closes: entry.closes,
  })),
  knowsLanguage: ["es-AR"],
  slogan: site.tagline,
};

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const postalAddress = fullAddress;
