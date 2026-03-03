import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Bar({
  thin = false,
  className,
  ...props
}: ComponentProps<"hr"> & { thin?: boolean }) {
  return (
    <hr
      className={cn(
        "border-foreground border",
        thin ? "w-16 md:w-16" : "w-16 md:w-30",
        className,
      )}
      {...props}
    />
  );
}
