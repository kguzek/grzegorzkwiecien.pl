import { Route } from "next";
import { getServerSideSitemap } from "next-sitemap";

import { getCategories } from "@/api/get-categories";
import { getPaintingIds } from "@/api/get-painting-ids";
import { DEFAULT_LOCALE, WEBSITE_URL } from "@/constants";

export async function GET() {
  const [categories, paintings] = await Promise.all([
    getCategories({ locale: DEFAULT_LOCALE }),
    getPaintingIds(),
  ]);

  const categoryPaths: Route[] = categories.map(
    (category) => `/portfolio/category/${category.id}`,
  );

  const paintingPaths: Route[] = paintings.map(
    (painting) => `/portfolio/painting/${painting.id}`,
  );

  const paths = [...categoryPaths, ...paintingPaths] satisfies Route[];

  return getServerSideSitemap(
    paths.map((path) => ({
      loc: `${WEBSITE_URL}${path}`,
      lastmod: new Date().toISOString(),
      changefreq: "weekly",
      priority: 0.5,
    })),
  );
}
