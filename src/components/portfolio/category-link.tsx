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
        "border-foreground bg-background relative rounded-t-2xl border-2 border-b-transparent pt-3 pb-2 text-nowrap lg:pt-4 lg:pb-3",
        isActive
          ? "px-5 pt-4 text-lg font-medium md:px-18 md:pt-5 lg:px-24 lg:pt-7 lg:text-xl xl:px-38"
          : "px-4 md:px-10 lg:px-14",
        className,
      )}
      href={`/portfolio/category/${category.id}`}
      {...props}
    >
      {category.name}
    </Link>
  );
}
