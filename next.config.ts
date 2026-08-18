import path from "node:path";

import type { NextConfig } from "next";

const projectRoot = path.resolve(__dirname);

const repoName = "jung-hormesa-configurador";

const nextConfig: NextConfig = {
  output: "export",
  basePath: `/${repoName}`,
  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  outputFileTracingRoot: projectRoot,

  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
