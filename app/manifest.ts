import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bratik Mukherjee (Bimbok) — Portfolio",
    short_name: "Bimbok",
    description:
      "Full-Stack Developer & Systems Architect based in Kolkata, India. Co-Founder of AlgoScope, GSSoC 2026 Maintainer, AWS Hackathon Finalist.",
    start_url: "/",
    display: "standalone",
    background_color: "#020203",
    theme_color: "#101216",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
