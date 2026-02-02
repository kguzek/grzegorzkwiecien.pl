import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Bar({ className, ...props }: ComponentProps<"hr">) {
  return (
    <hr
      className={cn("border-foreground w-16 border md:w-30", className)}
      {...props}
    />
  );
}
