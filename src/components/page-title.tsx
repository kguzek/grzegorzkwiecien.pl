import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function PageTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "font-accent text-6xl font-semibold italic max-sm:text-center lg:text-[96px]",
        className,
      )}
      {...props}
    />
  );
}
