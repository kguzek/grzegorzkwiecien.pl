import { ChevronLeft, ChevronRight } from "lucide-react";
import type { RefObject } from "react";
import type { StackedCarousel } from "react-stacked-center-carousel";

import { Button } from "@/components/ui/button";

export function PortfolioCarouselArrow({
  direction,
  carouselRef,
}: {
  direction: "left" | "right";
  carouselRef: RefObject<StackedCarousel | undefined>;
}) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <Button
      variant="ghost"
      className="size-20 cursor-pointer hover:bg-transparent"
      style={{ position: "absolute", top: "40%", [direction]: 10, zIndex: 10 }}
      onClick={() => {
        const carousel = carouselRef.current;
        if (carousel == null) {
          return;
        }
        if (direction === "left") {
          carousel.goBack();
        } else {
          carousel.goNext();
        }
      }}
    >
      <Icon className="size-full" />
    </Button>
  );
}
