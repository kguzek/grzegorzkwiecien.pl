import {
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const dist = resolve("dist");
const staging = await mkdtemp(resolve(".prerender-"));
const output = join(staging, "site");
const renderer = join(staging, "renderer");

try {
  await build({ build: { outDir: output } });
  await build({
    publicDir: false,
    build: { outDir: renderer, ssr: "src/entry-prerender.tsx" },
  });

  const { getLocalizedPages, renderPage, WEBSITE_URL } = await import(
    pathToFileURL(join(renderer, "entry-prerender.js")).href
  );
  const template = await readFile(join(output, "index.html"), "utf8");
  const snapshots = await getLocalizedPages();
  const sitemap = [];
  const dynamicSitemap = [];

  for (const snapshot of snapshots) {
    const { locale, pathname, page } = snapshot.route;
    const urlPath = `/${locale}${pathname === "/" ? "" : pathname}`;
    const file =
      page === "not-found"
        ? join(output, locale, "404.html")
        : join(output, urlPath, "index.html");
    const locales = snapshots
      .filter(({ route }) => route.pathname === pathname)
      .map(({ route }) => route.locale);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, renderPage(snapshot, template, locales));
    if (page !== "not-found") {
      const urls =
        page === "category" || page === "painting" ? dynamicSitemap : sitemap;
      urls.push(`<url><loc>${WEBSITE_URL}${urlPath}</loc></url>`);
    }
  }

  const writeSitemap = (name, urls) =>
    writeFile(
      join(output, name),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    );

  // Static hosts without nginx serve these documents directly.
  const localeRedirect = '<script src="/locale-redirect.js" defer></script>';
  const defaultNotFound = await readFile(
    join(output, "pl", "404.html"),
    "utf8",
  );
  await Promise.all([
    writeFile(
      join(output, "index.html"),
      `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="canonical" href="${WEBSITE_URL}/pl">
    <title>Grzegorz Kwiecień</title>
    ${localeRedirect}
  </head>
  <body><a href="/pl" hreflang="pl">Polski</a> · <a href="/en" hreflang="en" lang="en">English</a></body>
</html>
`,
    ),
    writeFile(
      join(output, "404.html"),
      defaultNotFound.replace("</head>", `${localeRedirect}\n</head>`),
    ),
    writeSitemap("sitemap.xml", sitemap),
    writeSitemap("server-sitemap.xml", dynamicSitemap),
    writeFile(
      join(output, "robots.txt"),
      `User-agent: *\nAllow: /\nSitemap: ${WEBSITE_URL}/sitemap.xml\nSitemap: ${WEBSITE_URL}/server-sitemap.xml\n`,
    ),
  ]);

  // Keep the previous artifact intact if a CMS request or prerender fails.
  await rm(dist, { recursive: true, force: true });
  await rename(output, dist);

  console.log(`Prerendered ${snapshots.length} localized pages into dist/.`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
