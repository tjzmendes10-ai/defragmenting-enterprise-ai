import type { NextConfig } from "next";

// The site is served from https://<user>.github.io/defragmenting-enterprise-ai,
// so production builds live under that sub-path. Local dev stays at "/".
const basePath =
  process.env.NODE_ENV === "production" ? "/defragmenting-enterprise-ai" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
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
