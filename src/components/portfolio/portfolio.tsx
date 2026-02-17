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
  const paintings = await getPaintings({
    filters: { category: { id: selectedCategory.id } },
  });

  return (
    <Section id="portfolio">
      <PageTitle>Portfolio</PageTitle>
      <Heading
        heading="Malarstwo"
        subheading="1990 - 2020"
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
