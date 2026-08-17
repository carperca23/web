import type { NextConfig } from "next";

// GitHub Pages serves this repo at https://carperca23.github.io/web/, so the
// site needs a "/web" base path — but only for that deployment, not for local
// dev or other hosts (Vercel, Netlify, a custom domain) that serve from "/".
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "web";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGithubPages ? `/${repoName}` : "",
  assetPrefix: isGithubPages ? `/${repoName}/` : "",
};

export default nextConfig;
