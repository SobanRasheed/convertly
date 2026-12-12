import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: every converter page is prerendered at build time.
  turbopack: {
    // The parent sandbox directory contains other projects' lockfiles; pin
    // the root here so Turbopack does not guess.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
