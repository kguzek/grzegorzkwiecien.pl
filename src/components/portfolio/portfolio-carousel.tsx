import type { ComponentProps } from "react";
import { useRef } from "react";
import {
  ResponsiveContainer,
  StackedCarousel,
} from "react-stacked-center-carousel";

import { useBrowserLocation } from "@/lib/use-browser-location";
import type { PaintingWithUrl } from "@/types";

import { PortfolioCard } from "./portfolio-card";
import { PortfolioCarouselArrow } from "./portfolio-carousel-arrow";
import { PortfolioCarouselCard } from "./portfolio-carousel-card";

const MINIMUM_SLIDE_WIDTH = 200;

/** Modified from https://botdanny.github.io/react-stacked-center-carousel */
export function PortfolioCarousel({
  paintings,
  onActiveSlideChange,
}: {
  paintings: PaintingWithUrl[];
  onActiveSlideChange: ComponentProps<
    typeof StackedCarousel
  >["onActiveSlideChange"];
}) {
  const carouselRef = useRef<StackedCarousel>(undefined);
  const location = useBrowserLocation();
  if (!location) {
    return (
      <div className="flex h-100 w-full justify-center sm:h-150">
        <PortfolioCard
          painting={paintings[0]}
          className="h-80 w-auto sm:h-140"
          width={300}
          height={500}
          isHoverable={false}
          isLink={false}
        />
      </div>
    );
  }
  return (
    <div className="w-full sm:relative">
      <ResponsiveContainer
        carouselRef={carouselRef}
        render={(parentWidth, carouselRefInner) => {
          let currentVisibleSlide = 5;
          // if (parentWidth <= 1440) currentVisibleSlide = 3;
          // if (parentWidth <= 1080) currentVisibleSlide = 1;
          if (parentWidth <= 1080) currentVisibleSlide = 3;
          return (
            <StackedCarousel
              ref={carouselRefInner}
              slideComponent={PortfolioCarouselCard}
              slideWidth={
                parentWidth < MINIMUM_SLIDE_WIDTH
                  ? parentWidth - 40
                  : parentWidth <= 607
                    ? MINIMUM_SLIDE_WIDTH
                    : 300
              }
              carouselWidth={parentWidth}
              data={paintings}
              currentVisibleSlide={currentVisibleSlide}
              maxVisibleSlide={5}
              onActiveSlideChange={onActiveSlideChange}
            />
          );
        }}
      />
      <PortfolioCarouselArrow direction="left" carouselRef={carouselRef} />
      <PortfolioCarouselArrow direction="right" carouselRef={carouselRef} />
    </div>
  );
}
