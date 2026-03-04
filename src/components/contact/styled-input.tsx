import { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { Input } from "../ui/input";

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
