import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dashboard", "/account", "/login", "/register", "/auth/"],
    },
    sitemap: "https://naivendistribution.com/sitemap.xml",
  };
}
