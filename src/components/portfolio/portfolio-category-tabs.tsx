import Link from "next/link";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PaintingWithUrl } from "@/types";
import { Category } from "@/types/backend";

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
  return (
    <Tabs value={selectedCategory.id.toString()}>
      <TabsList className="mx-auto my-10">
        {categories.map((category) => (
          <TabsTrigger
            key={`category-trigger-${category.id}`}
            value={category.id.toString()}
            asChild
          >
            <Link href={`/portfolio/category/${category.id}`}>
              {category.name}
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
      {categories.map((category) => (
        <TabsContent
          key={`category-content-${category.id}`}
          value={category.id.toString()}
        >
          <PortfolioCards paintings={paintings} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
