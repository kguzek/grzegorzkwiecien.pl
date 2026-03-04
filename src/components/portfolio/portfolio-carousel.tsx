"use client";
import { useRef } from "react";
import {
  ResponsiveContainer,
  StackedCarousel,
} from "react-stacked-center-carousel";

import type { Painting } from "@/types";

import { PortfolioCarouselArrow } from "./portfolio-carousel-arrow";
import { PortfolioCarouselCard } from "./portfolio-carousel-card";

/** Modified from https://botdanny.github.io/react-stacked-center-carousel */
export function PortfolioCarousel({ paintings }: { paintings: Painting[] }) {
  const ref = useRef<StackedCarousel>(undefined);
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <ResponsiveContainer
        carouselRef={ref}
        render={(parentWidth, carouselRef) => {
          let currentVisibleSlide = 5;
          // if (parentWidth <= 1440) currentVisibleSlide = 3;
          // if (parentWidth <= 1080) currentVisibleSlide = 1;
          if (parentWidth <= 1080) currentVisibleSlide = 3;
          return (
            <StackedCarousel
              ref={carouselRef}
              slideComponent={PortfolioCarouselCard}
              slideWidth={parentWidth < 300 ? parentWidth - 40 : 300}
              carouselWidth={parentWidth}
              data={paintings}
              currentVisibleSlide={currentVisibleSlide}
              maxVisibleSlide={5}
            />
          );
        }}
      />
      <>
        <PortfolioCarouselArrow direction="left" carouselRef={ref} />
        <PortfolioCarouselArrow direction="right" carouselRef={ref} />
      </>
    </div>
  );
}
