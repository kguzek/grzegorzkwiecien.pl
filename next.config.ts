import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { RemotePattern } from "next/dist/shared/lib/image-config";

import { API_URL } from "@/constants";

const API_URL_OBJECT = new URL(API_URL);

const imagePattern = {
  protocol: API_URL_OBJECT.protocol.replace(
    /:$/,
    "",
  ) as RemotePattern["protocol"],
  hostname: API_URL_OBJECT.hostname,
  port: API_URL_OBJECT.port,
  pathname: "/assets/*",
};

const nextConfig: NextConfig = {
  output: "standalone",
  reactCompiler: true,
  images: {
    remotePatterns: [imagePattern],
    contentDispositionType: "inline",
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
