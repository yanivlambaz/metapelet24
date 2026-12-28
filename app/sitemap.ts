import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { citySlugs } from "@/lib/data/cities";
import { serviceSlugs } from "@/lib/data/services";
import { cityServiceCombos } from "@/lib/data/city-service";
import { hospitalPageSlugs } from "@/lib/data/hospital-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const cityPages = citySlugs.map((city) => ({
    url: `${SITE_URL}/${city}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const servicePages = serviceSlugs.map((service) => ({
    url: `${SITE_URL}/services/${service}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const cityServicePages = cityServiceCombos.map((combo) => ({
    url: `${SITE_URL}/${combo.citySlug}/${combo.serviceSlug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const hospitalPages = hospitalPageSlugs.map((hospital) => ({
    url: `${SITE_URL}/hospitals/${hospital}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const legalPages = ["privacy-policy", "terms", "accessibility"].map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    ...cityPages,
    ...servicePages,
    ...cityServicePages,
    ...hospitalPages,
    {
      url: `${SITE_URL}/mishpacha-shniya`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    ...legalPages,
  ];
}
