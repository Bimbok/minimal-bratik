import type { MetadataRoute } from "next";

const DISALLOWED_PATHS = ["/api/admin/", "/api/resumes/active", "/api/trakt/auth"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Bingbot",
          "Applebot",
          "Applebot-Extended",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "CCBot",
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: "https://bratikmkj.vercel.app/sitemap.xml",
    host: "https://bratikmkj.vercel.app",
  };
}
