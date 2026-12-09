import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hardik-sankhla.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/", "/static/", "/assets/"],
    },
    sitemap: \`\${baseUrl}/sitemap.xml\`,
    host: baseUrl,
  };
}
