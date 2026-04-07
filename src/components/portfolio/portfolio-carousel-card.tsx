"use client";

import { useTranslations } from "next-intl";

import type { PaintingWithUrl } from "@/types";

import { PortfolioCard } from "./portfolio-card";

/** Modified from https://botdanny.github.io/react-stacked-center-carousel */
export function PortfolioCarouselCard({
  data,
  dataIndex,
  isCenterSlide,
  slideIndex,
  swipeTo,
}: {
  data: PaintingWithUrl[];
  dataIndex: number;
  isCenterSlide: boolean;
  slideIndex: number;
  swipeTo: (steps: number) => void;
}) {
  const t = useTranslations("portfolio");
  const painting = data[dataIndex % data.length];
  return (
    <div className="flex h-100 w-full justify-center select-none sm:h-150">
      <button
        className="h-11/12 w-fit not-disabled:cursor-pointer"
        aria-label={t("scrollToPosition", { slideIndex })}
        disabled={isCenterSlide}
        onClick={() => {
          swipeTo(slideIndex);
        }}
      >
        <PortfolioCard
          painting={painting}
          className="size-full h-80 rounded-none sm:h-140"
          width={300}
          height={500}
          draggable={false}
          isLink={false}
          isHoverable={false}
        />
      </button>
    </div>
  );
}
