import type { MetadataRoute } from "next";
import { getStaticRoutes, siteUrl } from "../site-data.mjs";

export default function sitemap(): MetadataRoute.Sitemap {
  return getStaticRoutes().map((route) => ({
    url: new URL(route, siteUrl).toString(),
  }));
}
