import type { MetadataRoute } from "next";

/** Well-known AI training/scraping crawlers, named so they are blocked even if a bot ignores "*". */
const AI_CRAWLERS = [
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-Web", "anthropic-ai",
  "Google-Extended", "Applebot-Extended", "PerplexityBot", "CCBot", "Bytespider",
  "Amazonbot", "FacebookBot", "meta-externalagent", "cohere-ai", "Diffbot", "ImagesiftBot",
];

/** Served at /robots.txt: ask every crawler, AI or not, to stay out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", disallow: "/" },
      { userAgent: AI_CRAWLERS, disallow: "/" },
    ],
  };
}
