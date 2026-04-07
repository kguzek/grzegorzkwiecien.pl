import { notFound } from "next/navigation";

import { getCategories } from "@/api/get-categories";
import { Portfolio } from "@/components/portfolio";

export default async function PortfolioCategoryPage({
  params,
}: PageProps<"/[locale]/portfolio/category/[category]">) {
  const { category: categoryId } = await params;
  if (!categoryId || isNaN(+categoryId) || !isFinite(+categoryId)) {
    notFound();
  }
  const categories = await getCategories();
  const selectedCategory = categories.find(
    (item) => String(item.id) === categoryId,
  );
  if (selectedCategory == null) {
    notFound();
  }

  return (
    <main>
      <Portfolio categories={categories} selectedCategory={selectedCategory} />
    </main>
  );
}
