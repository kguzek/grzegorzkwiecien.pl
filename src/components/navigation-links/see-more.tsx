import { NavigationLink } from "./navigation-link";
import { NavigationLinkProps } from "./types";

export function SeeMore(props: Omit<NavigationLinkProps, "children">) {
  return <NavigationLink {...props}>Zobacz więcej</NavigationLink>;
}
