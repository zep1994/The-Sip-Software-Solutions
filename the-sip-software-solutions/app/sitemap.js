import { services } from "./services/data.js";
export default function sitemap() {
  const base = "https://thesipwebstudio.com";
  const previous = "2026-11-18";
  const revised = "2026-12-07";
  const storyRevised = "2026-12-15";
  const storyPaths = new Set(["/about", "/contact"]);
  const revisedPaths = new Set([
    "/",
    "/about",
    "/services",
    "/web-design-ridgeland-ms",
    "/web-design-brandon-ms",
    "/web-design-flowood-ms",
    "/web-design-madison-ms",
    "/services/crm-integrations",
    "/services/website-design",
    "/services/local-seo",
    ...services.map(({ slug }) => `/services/${slug}`),
  ]);
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about` },
    { url: `${base}/contact` },
    { url: `${base}/web-design-ridgeland-ms` },
    { url: `${base}/web-design-brandon-ms` },
    { url: `${base}/web-design-flowood-ms` },
    { url: `${base}/web-design-madison-ms` },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.9 },
    ...services.map(({ slug }) => ({ url: `${base}/services/${slug}`, changeFrequency: "monthly", priority: 0.8 })),
    { url: `${base}/work/magnolia-mergers-acquisitions`, changeFrequency: "monthly", priority: 0.8 },
  ].map(entry => {
    const path = new URL(entry.url).pathname.replace(/\/$/, "") || "/";
    const lastModified = storyPaths.has(path) ? storyRevised : revisedPaths.has(path) ? revised : previous;
    return { ...entry, lastModified };
  });
}
