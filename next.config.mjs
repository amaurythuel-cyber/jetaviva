const isGithubPages = process.env.GITHUB_ACTIONS === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: isGithubPages ? "/jetaviva" : "",
  assetPrefix: isGithubPages ? "/jetaviva/" : "",
  images: { unoptimized: true },
};

export default nextConfig;
