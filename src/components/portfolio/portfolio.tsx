import { useTranslations } from "use-intl";

import type { PaintingWithUrl } from "@/types";
import { Category } from "@/types/backend";

import { Heading } from "../heading";
import { PageTitle } from "../page-title";
import { Section } from "../section";
import { PortfolioCategoryTabs } from "./portfolio-category-tabs";

export function Portfolio({
  categories,
  selectedCategory,
  paintings,
}: {
  categories: Category[];
  selectedCategory: Category;
  paintings: PaintingWithUrl[];
}) {
  const t = useTranslations("portfolio");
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
