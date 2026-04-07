"use client";

import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";

import { NavigationLink } from "./navigation-link";
import { NavigationLinkProps } from "./types";

export function GoBack({ children, ...props }: NavigationLinkProps) {
  const t = useTranslations("portfolio");

  return (
    <NavigationLink {...props}>
      <ArrowLeft />
      {children ?? t("backToPaintings")}
    </NavigationLink>
  );
}
