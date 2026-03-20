import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Bar({
  thin = false,
  full = false,
  className,
  ...props
}: ComponentProps<"hr"> & { thin?: boolean; full?: boolean }) {
  return (
    <hr
      className={cn(
        "border-foreground border",
        full ? "w-full" : thin ? "w-16 md:w-16" : "w-16 md:w-30",
        className,
      )}
      {...props}
    />
  );
}
