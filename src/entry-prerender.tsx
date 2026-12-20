import { renderToString } from "react-dom/server";

import { getAboutSections } from "@/api/get-about-sections";
import { getCategories } from "@/api/get-categories";
import { getPaintings } from "@/api/get-paintings";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, WEBSITE_URL } from "@/constants";
import {
  DEFAULT_CATEGORY_ID,
  FIXED_PATHS,
  localizedPath,
  matchRoute,
} from "@/routes";
import { Site } from "@/site";
import type { SiteSnapshot } from "@/site";
import type { Locale } from "@/types";

export { DEFAULT_LOCALE, localizedPath, WEBSITE_URL };

async function getPages(locale: Locale) {
  const [sections, categories, paintings] = await Promise.all([
    getAboutSections({ locale }),
    getCategories({ locale }),
    getPaintings({ locale }),
  ]);
  if (!categories.some(({ id }) => id === DEFAULT_CATEGORY_ID)) {
    throw new Error(
      `Directus is missing default portfolio category ${DEFAULT_CATEGORY_ID} (${locale})`,
    );
  }

  const paths = [
    ...FIXED_PATHS,
    ...categories.map(({ id }) => `/portfolio/category/${id}`),
    ...paintings.map(({ id }) => `/portfolio/painting/${id}`),
    "/404",
  ];

  return paths.map((pathname): SiteSnapshot => {
    const route = matchRoute(localizedPath(locale, pathname));
    switch (route.page) {
      case "home":
        return {
          route,
          content: {
            sections,
            paintings: paintings.filter((item) => item.showInCarousel),
          },
        };
      case "about":
        return { route, content: { sections } };
      case "portfolio":
      case "category": {
        const id = route.page === "category" ? route.id : DEFAULT_CATEGORY_ID;
        return {
          route,
          content: {
            categories,
            paintings: paintings.filter((item) => item.category.id === id),
          },
        };
      }
      case "painting": {
        const { id } = route;
        return {
          route,
          content: { paintings: paintings.filter((item) => item.id === id) },
        };
      }
      default:
        return { route };
    }
  });
}

const description = {
  pl: "Portfolio Grzegorza Kwietna: obrazy olejne i inne techniki malarskie na płótnie i różnych podłożach z lat 1990–2020, unikalne prace artystyczne.",
  en: "Grzegorz Kwiecień’s portfolio: oil paintings and other techniques on canvas and other surfaces, featuring original artworks from 1990–2020.",
};
const openGraphDescription = {
  ...description,
  pl: "Portfolio Grzegorza Kwietna obejmuje malarstwo z lat 1990–2020: obrazy olejne oraz prace w różnych technikach na płótnie i innych podłożach, ukazujące różnorodność stylów artysty.",
};
const title = {
  pl: "Grzegorz Kwiecień - Malarstwo z serca | Portfolio",
  en: "Grzegorz Kwiecień - Painting from the Heart | Portfolio",
};

export function renderPage(
  snapshot: SiteSnapshot,
  template: string,
  locales: Locale[],
) {
  const { locale, pathname, page } = snapshot.route;
  const canonical = `${WEBSITE_URL}${localizedPath(locale, pathname)}`;
  const metadata = renderToString(
    <>
      <title>{title[locale]}</title>
      <meta name="description" content={description[locale]} />
      {page === "not-found" ? (
        <meta name="robots" content="noindex" />
      ) : (
        <>
          <link rel="canonical" href={canonical} />
          {locales.map((item) => (
            <link
              key={item}
              rel="alternate"
              hrefLang={item}
              href={`${WEBSITE_URL}${localizedPath(item, pathname)}`}
            />
          ))}
          {locales.includes(DEFAULT_LOCALE) && (
            <link
              rel="alternate"
              hrefLang="x-default"
              href={`${WEBSITE_URL}${localizedPath(DEFAULT_LOCALE, pathname)}`}
            />
          )}
          <meta property="og:url" content={canonical} />
        </>
      )}
      <meta property="og:title" content={title[locale]} />
      <meta property="og:description" content={openGraphDescription[locale]} />
      <meta property="og:site_name" content="Grzegorz Kwiecień Malarstwo" />
      <meta
        property="og:locale"
        content={locale === "pl" ? "pl_PL" : "en_GB"}
      />
      <meta property="og:type" content="website" />
    </>,
  );
  const serialized = JSON.stringify(snapshot).replace(/</g, "\\u003c");

  return template
    .replace('lang="pl"', `lang="${locale}"`)
    .replace("<!--head-->", () => metadata)
    .replace("<!--app-->", () => renderToString(<Site {...snapshot} />))
    .replace(
      "<!--snapshot-->",
      () =>
        `<script id="site-snapshot" type="application/json">${serialized}</script>`,
    );
}

export async function getLocalizedPages() {
  return (await Promise.all(SUPPORTED_LOCALES.map(getPages))).flat();
}
