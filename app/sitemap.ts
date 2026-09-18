import type { MetadataRoute } from "next";
import { allProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ptrefer.com";

  const projectRoutes: MetadataRoute.Sitemap = allProjects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
