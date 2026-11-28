import type { MetadataRoute } from "next";
import { cities, platforms } from "@/data/catalog.ts";
import { guides } from "@/data/guides.ts";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://correcerto.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/teste",
    "/bonus",
    "/apps",
    "/cidades",
    "/guias",
    "/como-funciona",
    "/termos",
    "/privacidade",
    ...platforms.map((p) => `/apps/${p.slug}`),
    ...cities.map((c) => `/cidades/${c.slug}`),
    ...cities.flatMap((c) => platforms.map((p) => `/cidades/${c.slug}/${p.slug}`)),
    ...guides.map((g) => `/guias/${g.slug}`),
  ];
  return paths.map((p) => ({ url: `${SITE}${p}`, changeFrequency: "weekly", priority: p === "/" ? 1 : 0.7 }));
}
