import type { MetadataRoute } from "next";
import { getEnv } from "@/lib/get-runtime-env";

export default function robots(): MetadataRoute.Robots {
  const domainUrl = getEnv('NEXT_PUBLIC_DOMAIN_URL');
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ['/*?*'],
    },
    sitemap: `${domainUrl}/sitemap.xml`,
  }
}