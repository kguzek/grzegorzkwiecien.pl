import Link from "next/link";
import { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import type { Category } from "@/types/backend";

export function CategoryLink({
  isActive,
  category,
  className,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "children"> & {
  isActive: boolean;
  category: Category;
}) {
  return (
    <Link
      className={cn(
        "border-foreground bg-background relative rounded-t-2xl border-2 border-b-transparent pt-4 pb-3",
        isActive ? "px-38 pt-7 text-xl font-medium" : "px-14",
        className,
      )}
      href={`/portfolio/category/${category.id}`}
      {...props}
    >
      {category.name}
    </Link>
  );
}
