import { Link } from "@/components/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { NavigationLinkProps } from "./types";

export function NavigationLink({ className, ...props }: NavigationLinkProps) {
  return (
    <Button variant="link" asChild>
      <Link className={cn("pr-0 pl-0 underline", className)} {...props} />
    </Button>
  );
}
