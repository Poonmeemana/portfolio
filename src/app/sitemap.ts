import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";

// One entry per tab page.
export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((item) => ({
    url: item.href === "/" ? site.url : `${site.url}${item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
