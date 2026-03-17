"use client";

import { useState } from "react";

import { getPaintingTitle } from "@/lib/get-painting-title";
import type { Painting } from "@/types";

import { SeeMore } from "../navigation-links";
import { PortfolioCarousel } from "./portfolio-carousel";

export function PortfolioPreviewContent({
  paintings,
}: {
  paintings: Painting[];
}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const activeSlide = paintings[activeSlideIndex];
  const seeMoreHref = `/portfolio/painting/${activeSlide.id}`;
  const seeMoreLabel = `Zobacz więcej (${getPaintingTitle(activeSlide)})`;
  return (
    <>
      <PortfolioCarousel
        paintings={paintings}
        onActiveSlideChange={(slideIndex) => {
          setActiveSlideIndex(slideIndex);
        }}
      />
      <SeeMore className="ml-auto" href={seeMoreHref} label={seeMoreLabel} />
    </>
  );
}
