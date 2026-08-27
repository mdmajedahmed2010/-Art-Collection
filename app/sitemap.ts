/**
 * Art Collection — Sitemap
 * Auto-generated sitemap for search engines
 */

import type { MetadataRoute } from "next";

const BASE_URL = "https://artcollectionbd.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/contact",
    "/terms",
    "/refund-policy",
    "/privacy-policy",
    "/track-order",
    "/categories",
    "/products",
    "/collections",
    "/login",
    "/register",
  ];

  const collections = [
    "/collections/exclusive-three-piece-sets",
    "/collections/ganga-festive-silk-cotton",
    "/collections/rangriti-modal-handwork",
    "/collections/shibori-tie-dye",
    "/collections/handblock-floral-cotton",
    "/collections/festive-party-boutique",
    "/collections/new-arrivals",
    "/collections/featured",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const collectionEntries: MetadataRoute.Sitemap = collections.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  return [...staticEntries, ...collectionEntries];
}

