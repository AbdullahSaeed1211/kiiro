import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A stray lockfile in the home directory makes Next guess the wrong workspace
  // root. Pin it to this project.
  turbopack: {
    root: __dirname,
  },
  // Full static export → `out/`, served from Cloudflare Pages. The contact
  // form's POST /api/contact lives in functions/api/contact.js (Pages
  // Function), since route handlers aren't supported in static exports.
  output: "export",
};

export default nextConfig;
