import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    formats: ["image/avif", "image/webp"],
    path: "/_next/image",
    loader: "default",
    loaderFile: "",
    domains: [],
    remotePatterns: [],
  },
};

export default nextConfig;
