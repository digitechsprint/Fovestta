import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Blog images uploaded from the admin panel (bucket: fovestta-blog-images).
      { protocol: "https", hostname: "oirbzenohjlmvaxwyflz.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
};

export default nextConfig;
