import type { MetadataRoute } from "next";
import { business } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: business.url,
      lastModified: new Date("2026-06-19"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
