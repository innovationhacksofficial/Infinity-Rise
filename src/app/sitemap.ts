import type { MetadataRoute } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { INSIGHTS_ARTICLES } from "@/config/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_CONFIG.siteUrl;
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/about", priority: 0.9 },
    { path: "/services", priority: 0.95 },
    { path: "/solutions", priority: 0.9 },
    { path: "/projects", priority: 0.85 },
    { path: "/careers", priority: 0.75 },
    { path: "/insights", priority: 0.85 },
    { path: "/contact", priority: 0.95 },
    { path: "/privacy-policy", priority: 0.4 },
    { path: "/terms", priority: 0.4 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.path === "" ? "weekly" : "monthly",
    priority: route.priority,
  }));

  const articleEntries: MetadataRoute.Sitemap = INSIGHTS_ARTICLES.map(
    (article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  return [...staticEntries, ...articleEntries];
}
