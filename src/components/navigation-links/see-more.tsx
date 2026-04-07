"use client";

import { useTranslations } from "next-intl";

import { NavigationLink } from "./navigation-link";
import { NavigationLinkProps } from "./types";

export function SeeMore({
  label,
  ...props
}: Omit<NavigationLinkProps, "children"> & { label?: string }) {
  const t = useTranslations("portfolio");

  return <NavigationLink {...props}>{label ?? t("seeMore")}</NavigationLink>;
}
