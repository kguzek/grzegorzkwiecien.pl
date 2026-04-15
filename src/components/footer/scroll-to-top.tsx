"use client";
import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";

import { scrollToTop } from "@/lib/scroll-to-top";

import { Button } from "../ui/button";

export function ScrollToTop() {
  const t = useTranslations("footer");

  return (
    <Button variant="link" className="cursor-pointer" onClick={scrollToTop}>
      {t("scrollToTop")} <ArrowUp />
    </Button>
  );
}
