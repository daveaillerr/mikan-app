import type { MetadataRoute } from "next";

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

  return staticRoutes;
}
