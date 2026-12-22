import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export, served by GitHub Pages.
  output: "export",
  trailingSlash: true,
  images: {
    // GitHub Pages has no image optimization server.
    unoptimized: true,
  },
  experimental: {
    // One 404 page for the whole site: with a root layout per language, there is no shared one
    // for `not-found.tsx` to use.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
