import type { MetadataRoute } from "next";

import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Fecha de la última revisión editorial del sitio (build reproducible). */
const lastModified = new Date("2026-12-11");

type Entry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const entries: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/servicios/", priority: 0.9, changeFrequency: "monthly" },
  ...services.map((service) => ({
    path: `/servicios/${service.slug}/`,
    priority: 0.8,
    changeFrequency: "yearly" as const,
  })),
  { path: "/sobre-nosotros/", priority: 0.6, changeFrequency: "yearly" },
  { path: "/equipo/", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contacto/", priority: 0.7, changeFrequency: "yearly" },
  { path: "/aviso-legal/", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacidad/", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookies/", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
