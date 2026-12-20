import type { MetadataRoute } from "next";
import { GALLERY_IMAGES, SITE_URL } from "../lib/gallery-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        ...GALLERY_IMAGES.map((img) => `${SITE_URL}${img.src}`),
        `${SITE_URL}/banner.png`,
      ],
    },
  ];
}
