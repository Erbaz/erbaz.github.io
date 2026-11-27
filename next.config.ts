import type { NextConfig } from "next";

// GitHub Pages serves the site under /<repo-name>, so the build needs a
// matching basePath + assetPrefix. Set GITHUB_PAGES=false (or unset) for a
// root deployment / local preview.
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isGitHubPages ? "/erbaz-portfolio" : "",
  assetPrefix: isGitHubPages ? "/erbaz-portfolio/" : "",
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
