import type { MetadataRoute } from "next";
import { FEATURED_SYSTEMS, TECHNICAL_NOTES } from "../data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://hardik-sankhla.vercel.app";
  const lastModified = new Date("2027-01-01");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/experience`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/notes`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...FEATURED_SYSTEMS.map((sys) => ({
      url: `${baseUrl}/systems/${sys.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...TECHNICAL_NOTES.map((note) => ({
      url: `${baseUrl}/notes/${note.slug}`,
      lastModified: new Date(note.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
