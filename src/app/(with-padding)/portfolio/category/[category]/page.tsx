import { notFound } from "next/navigation";

import { getCategories } from "@/api/get-categories";
import { getPaintings } from "@/api/get-paintings";
import { Heading } from "@/components/heading";
import { PageTitle } from "@/components/page-title";
import { PortfolioCategoryTabs } from "@/components/portfolio/portfolio-category-tabs";
import { Section } from "@/components/section";

export default async function PortfolioCategoryPage({
  params,
}: PageProps<"/portfolio/category/[category]">) {
  const { category: categoryId } = await params;
  if (!categoryId || isNaN(+categoryId) || !isFinite(+categoryId)) {
    notFound();
  }
  const categories = await getCategories();
  const category = categories.find((item) => String(item.id) === categoryId);
  if (category == null) {
    notFound();
  }

  const paintings = await getPaintings({
    filters: { category: { id: categoryId } },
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
        selectedCategory={category}
      />
    </Section>
  );
}
