import { execSync } from "node:child_process";
import type { NextConfig } from "next";

// Version shown in the footer: 1.<number of commits>
let commits = "0";
try {
  commits = execSync("git rev-list --count HEAD").toString().trim();
} catch {}

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_VERSION: `1.${commits}` },
  cacheComponents: true,
  partialPrefetching: true,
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
