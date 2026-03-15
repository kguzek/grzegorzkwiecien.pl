import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function HomepageHeading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-accent text-4xl font-semibold italic max-sm:text-center lg:text-[64px]",
        className,
      )}
      {...props}
    />
  );
}
