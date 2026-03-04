import { ComponentProps } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function StyledInput({
  className,
  ...props
}: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn("border-foreground rounded-xl border-2 lg:p-6", className)}
      {...props}
    />
  );
}
