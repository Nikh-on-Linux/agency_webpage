import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://arogyai.tech";
  const now = new Date();

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/why-we-exist", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/apply", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/how-it-works", priority: 0.7, changeFrequency: "monthly" as const },
    {
      path: "/solutions/manufacturing-quotation-automation",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/solutions/enterprise-rag",
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
