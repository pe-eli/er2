import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // vinext/Cloudflare serves the responsive local assets directly. Disabling
  // the Next image endpoint avoids the dev overlay crash when its asset
  // binding is unavailable.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
