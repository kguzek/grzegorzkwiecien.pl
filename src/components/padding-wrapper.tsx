import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function PaddingWrapper({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-4 px-4 tracking-tighter md:px-20 lg:px-38", className)}
      {...props}
    />
  );
}
