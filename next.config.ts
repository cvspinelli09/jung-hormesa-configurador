import path from "node:path";

import type { NextConfig } from "next";

// Pino explicitamente a raiz do projeto: há um package-lock.json em C:\Users\Spinelli
// (fora deste repositório) que faz o Next inferir a raiz errada do workspace.
const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  output: "export",

  images: {
    unoptimized: true,
  },

  outputFileTracingRoot: projectRoot,

  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
