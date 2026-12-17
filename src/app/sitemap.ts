import type { MetadataRoute } from "next";
import { FEATURES } from "@/data/mikan";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://mikan-app.example.com";
  const staticRoutes = [
    "",
    "/showcase",
    "/people",
    "/about",
    "/pilot",
    "/join",
    "/press-kit",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const featureRoutes = FEATURES.map((f) => ({
    url: `${base}/showcase/${f.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...featureRoutes];
}
