import { NavigationLink } from "./navigation-link";
import { NavigationLinkProps } from "./types";

export function SeeMore({
  label = "Zobacz więcej",
  ...props
}: Omit<NavigationLinkProps, "children"> & { label?: string }) {
  return <NavigationLink {...props}>{label}</NavigationLink>;
}
