// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
import { writeFileSync, readFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://bigtechsolar.pk";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/residential-solar", changefreq: "monthly", priority: "0.9" },
  { path: "/commercial-industrial-solar", changefreq: "monthly", priority: "0.9" },
  { path: "/solar-panels", changefreq: "monthly", priority: "0.8" },
  { path: "/battery-storage", changefreq: "monthly", priority: "0.8" },
  { path: "/how-solar-works", changefreq: "monthly", priority: "0.6" },
  { path: "/installation-process", changefreq: "monthly", priority: "0.6" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/why-big-tech-solar", changefreq: "monthly", priority: "0.7" },
  { path: "/calculators", changefreq: "monthly", priority: "0.8" },
  { path: "/talk-to-expert", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/areas", changefreq: "monthly", priority: "0.9" },
  { path: "/projects", changefreq: "monthly", priority: "0.8" },
];

// Parse area slugs from src/data/areas.ts without importing it (it pulls in image assets).
const areasSrc = readFileSync(resolve("src/data/areas.ts"), "utf8");
const slugs = Array.from(areasSrc.matchAll(/slug:\s*["']([^"']+)["']/g)).map((m) => m[1]);

const areaEntries: SitemapEntry[] = slugs.map((slug) => ({
  path: `/${slug}`,
  changefreq: "monthly",
  priority: "0.9",
}));

const entries: SitemapEntry[] = [...staticEntries, ...areaEntries];

function generateSitemap(items: SitemapEntry[]) {
  const urls = items.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
    ``,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);