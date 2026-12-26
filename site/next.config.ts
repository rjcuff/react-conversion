import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The component lives one folder up, in ../src.
  turbopack: { root: path.join(__dirname, "..") },
};

export default nextConfig;
