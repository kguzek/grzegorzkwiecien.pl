import { ArrowLeft } from "lucide-react";

import { NavigationLink } from "./navigation-link";
import { NavigationLinkProps } from "./types";

export function GoBack({ children = "Powrót", ...props }: NavigationLinkProps) {
  return (
    <NavigationLink {...props}>
      <ArrowLeft />
      {children}
    </NavigationLink>
  );
}
