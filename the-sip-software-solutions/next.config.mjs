/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { minimumCacheTTL: 2592000 },
  poweredByHeader: false,
  output: "standalone",
  async redirects() {
    return [
      { source: "/services/essential-care", destination: "/services/website-care", permanent: true },
      { source: "/services/business-care", destination: "/services/website-care", permanent: true },
      { source: "/services/local-growth", destination: "/services/local-seo", permanent: true },
      { source: "/services/ai-automation", destination: "/services", permanent: true },
      { source: "/services/ai-solutions", destination: "/services", permanent: true },
      { source: "/services/ai-document-tools", destination: "/services", permanent: true },
    ];
  },
};

export default nextConfig;
