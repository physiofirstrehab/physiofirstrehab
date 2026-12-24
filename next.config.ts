import { execSync } from "node:child_process";
import type { NextConfig } from "next";

// Version shown in the footer: 1.<number of commits>
let commits = "0";
try {
  commits = execSync("git rev-list --count HEAD").toString().trim();
} catch {}

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_VERSION: `1.${commits}` },
  // Static export for GitHub Pages; each page becomes its own folder with an index.html
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
