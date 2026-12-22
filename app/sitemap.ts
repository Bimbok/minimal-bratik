import type { MetadataRoute } from "next";
import { GALLERY_IMAGES, SITE_URL } from "../lib/gallery-data";
import { PORTFOLIO_DATA } from "../lib/portfolio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectImages = PORTFOLIO_DATA.projects
    .map((p) => p.imagePath)
    .filter((p): p is string => Boolean(p))
    .map((src) => `${SITE_URL}${src}`);

  const certImages = PORTFOLIO_DATA.certifications
    .map((c) => c.imagePath)
    .filter((p): p is string => Boolean(p))
    .map((src) => `${SITE_URL}${src}`);

  const uniqueImages = Array.from(
    new Set([
      ...GALLERY_IMAGES.map((img) => `${SITE_URL}${img.src}`),
      `${SITE_URL}/banner.png`,
      ...projectImages,
      ...certImages,
    ])
  );

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: uniqueImages,
    },
  ];
}
