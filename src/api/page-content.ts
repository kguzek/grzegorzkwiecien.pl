import { DEFAULT_CATEGORY_ID } from "@/routes";
import type { PageRoute } from "@/routes";
import type { PaintingWithUrl } from "@/types";
import type { AboutSectionData, Category } from "@/types/backend";

import { getAboutSections } from "./get-about-sections";
import { getCategories } from "./get-categories";
import { getPaintings } from "./get-paintings";

export interface PageContent {
  sections?: AboutSectionData[];
  categories?: Category[];
  paintings?: PaintingWithUrl[];
}

export function usesCms(route: PageRoute) {
  return ["home", "about", "portfolio", "category", "painting"].includes(
    route.page,
  );
}

export async function fetchPageContent(
  route: PageRoute,
  signal?: AbortSignal,
): Promise<PageContent> {
  const options = { locale: route.locale, signal };
  switch (route.page) {
    case "home": {
      const [sections, paintings] = await Promise.all([
        getAboutSections(options),
        getPaintings({ ...options, filters: { showInCarousel: true } }),
      ]);
      return { sections, paintings };
    }
    case "about":
      return { sections: await getAboutSections(options) };
    case "portfolio":
    case "category": {
      const id = route.page === "category" ? route.id : DEFAULT_CATEGORY_ID;
      const [categories, paintings] = await Promise.all([
        getCategories(options),
        getPaintings({ ...options, filters: { category: { id } } }),
      ]);
      return { categories, paintings };
    }
    case "painting":
      return {
        paintings: await getPaintings({
          ...options,
          filters: { id: route.id },
        }),
      };
    default:
      return {};
  }
}
