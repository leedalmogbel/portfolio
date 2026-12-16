import type { MetadataRoute } from "next";
import { caseStudies, profile } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/archive", "/resume", ...caseStudies.map(({ slug }) => `/projects/${slug}`)]
    .map((path) => ({ url: new URL(path, profile.url).toString() }));
}
