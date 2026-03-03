"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import {
  ResponsiveContainer,
  StackedCarousel,
} from "react-stacked-center-carousel";

import type { Painting } from "@/types";

import { Button } from "../ui/button";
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
          if (parentWidth <= 1440) currentVisibleSlide = 3;
          if (parentWidth <= 1080) currentVisibleSlide = 1;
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
        <Button
          variant="outline"
          className="cursor-pointer"
          style={{ position: "absolute", top: "40%", left: 10, zIndex: 10 }}
          onClick={() => {
            ref.current?.goBack();
          }}
        >
          <ArrowLeft />
        </Button>
        <Button
          variant="outline"
          className="cursor-pointer"
          style={{ position: "absolute", top: "40%", right: 10, zIndex: 10 }}
          onClick={() => {
            ref.current?.goNext();
          }}
        >
          <ArrowRight />
        </Button>
      </>
    </div>
  );
}
