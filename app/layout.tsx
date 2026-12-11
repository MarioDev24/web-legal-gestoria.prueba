import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/content/site";
import { absoluteUrl, baseUrl, organizationSchema } from "@/lib/seo";

import "./globals.css";

const fraunces = localFont({
  src: "./fonts/fraunces-latin.woff2",
  weight: "400 700",
  variable: "--font-fraunces",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${site.name} — Asesoría jurídica y gestoría en ${site.address.city}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  category: "legal",
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: absoluteUrl("/"),
    siteName: site.name,
    title: `${site.name} — Asesoría jurídica y gestoría en ${site.address.city}`,
    description: site.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${site.name}, asesoría jurídica y gestoría en ${site.address.city}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Asesoría jurídica y gestoría en ${site.address.city}`,
    description: site.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1826",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
