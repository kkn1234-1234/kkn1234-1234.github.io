import path from "node:path";
import type { NextConfig } from "next";

/** `npm run build:pages` sets this. Every other build targets a Node host such as Vercel. */
const forPages = process.env.NEXT_PUBLIC_DEPLOY_TARGET === "github-pages";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const sharedConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    // Pins the project root so a lockfile in a parent folder is never picked up.
    root: path.resolve(__dirname),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

const serverConfig: NextConfig = {
  ...sharedConfig,
  // `route.server.ts` files need a running server, so only this build sees them.
  pageExtensions: ["server.ts", "tsx", "ts"],
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

const pagesConfig: NextConfig = {
  ...sharedConfig,
  output: "export",
  // Empty for a USERNAME.github.io repository, "/repository" for any other.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  // Writes work/resqnet/index.html, which GitHub Pages serves without redirects.
  trailingSlash: true,
  pageExtensions: ["tsx", "ts"],
  // GitHub Pages can't resize images. scripts/export-images.mjs makes the files this loader names.
  images: { loader: "custom", loaderFile: "./src/lib/export-image-loader.ts", qualities: [75, 85] },
};

export default forPages ? pagesConfig : serverConfig;
