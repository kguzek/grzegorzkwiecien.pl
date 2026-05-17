import { getLocale, getTranslations } from "next-intl/server";

import { getPaintings } from "@/api/get-paintings";
import { Category } from "@/types/backend";

import { Heading } from "../heading";
import { PageTitle } from "../page-title";
import { Section } from "../section";
import { PortfolioCategoryTabs } from "./portfolio-category-tabs";

export async function Portfolio({
  categories,
  selectedCategory,
}: {
  categories: Category[];
  selectedCategory: Category;
}) {
  const t = await getTranslations("portfolio");
  const locale = await getLocale();
  const paintings = await getPaintings({
    locale,
    filters: { category: { id: selectedCategory.id } },
  });

  return (
    <Section id="portfolio">
      <PageTitle>{t("title")}</PageTitle>
      <Heading
        heading={t("painting")}
        subheading={t("dateRange")}
        className="mt-2 sm:gap-4 md:gap-10 lg:ml-24 lg:gap-18"
      />
      <PortfolioCategoryTabs
        paintings={paintings}
        categories={categories}
        selectedCategory={selectedCategory}
      />
    </Section>
  );
}
