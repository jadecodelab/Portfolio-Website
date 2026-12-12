import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import("next").NextConfig} */
const nextConfig = {
  // Dev only: let other devices on the home network (the "Network" URL from npm run dev)
  // load the dev server's JavaScript. Has no effect on the deployed site.
  allowedDevOrigins: ["192.168.*.*"],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;