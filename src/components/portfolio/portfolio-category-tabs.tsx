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
      <nav className="flex items-end max-sm:justify-center">
        {categories.map((category, categoryIndex) => (
          <CategoryLink
            key={`category-link-${category.id}`}
            isActive={category.id === selectedCategory.id}
            category={category}
            className={cn({
              "-ml-3": categoryIndex > 0,
              "rounded-tr-none pr-7 md:pr-13 lg:pr-17":
                categoryIndex < selectedCategoryIndex,
              "rounded-tl-none pl-7 md:pl-13 lg:pl-17":
                categoryIndex > selectedCategoryIndex,
            })}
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
