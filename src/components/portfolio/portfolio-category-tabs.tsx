import { cn } from "@/lib/utils";
import { PaintingWithUrl } from "@/types";
import { Category } from "@/types/backend";

import { Bar } from "../bar";
import { CategoryLink } from "./category-link";
import { PortfolioCards } from "./portfolio-cards";

export function PortfolioCategoryTabs({
  paintings,
  categories,
  selectedCategory,
}: {
  paintings: PaintingWithUrl[];
  categories: Category[];
  selectedCategory: Category;
}) {
  const selectedCategoryIndex = categories.findIndex(
    (category) => category.id === selectedCategory.id,
  );
  return (
    <section className="mt-10 flex flex-col gap-10">
      <nav className="flex items-end">
        {categories.map((category, categoryIndex) => (
          <CategoryLink
            key={`category-link-${category.id}`}
            isActive={category.id === selectedCategory.id}
            category={category}
            className={cn({ "-ml-7": categoryIndex > 0 })}
            style={{
              // marginLeft: categoryIndex * -18,
              zIndex:
                categories.length -
                Math.abs(selectedCategoryIndex - categoryIndex),
            }}
          />
        ))}
        <Bar
          className="absolute right-0 left-0 w-screen!"
          style={{ zIndex: categories.length - 1 }}
        />
      </nav>
      <PortfolioCards paintings={paintings} />
    </section>
  );
}
