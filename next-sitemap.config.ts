import type { IConfig } from "next-sitemap";

// @ts-expect-error this is not compiled
import { WEBSITE_URL } from "./src/constants/legal.ts";

const DYNAMIC_SITEMAP_PATH = "/server-sitemap.xml";

const sitemapConfig: IConfig = {
  siteUrl: WEBSITE_URL,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: [DYNAMIC_SITEMAP_PATH],
  robotsTxtOptions: {
    additionalSitemaps: [`${WEBSITE_URL}${DYNAMIC_SITEMAP_PATH}`],
  },
};

export default sitemapConfig;
