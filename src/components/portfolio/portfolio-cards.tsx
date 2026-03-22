"use client";

import { getPaintingTitle } from "@/lib/get-painting-title";
import { cn } from "@/lib/utils";
import { PaintingWithUrl } from "@/types";

import { Heading } from "../heading";
import { PortfolioCard } from "./portfolio-card";

const UNKNOWN_YEAR = "unknown-year" satisfies PropertyKey;

export function PortfolioCards({
  paintings,
}: {
  paintings: PaintingWithUrl[];
}) {
  const paintingsByYear = paintings.reduce<
    Partial<Record<number | typeof UNKNOWN_YEAR, PaintingWithUrl[]>>
  >((current, painting) => {
    const year = painting.year ?? UNKNOWN_YEAR;
    if (current[year] == null) {
      current[year] = [];
    }
    current[year].push(painting);
    return current;
  }, {});
  const sortedPaintings = Object.entries(paintingsByYear).toSorted(
    ([yearA], [yearB]) =>
      yearA === UNKNOWN_YEAR
        ? 1
        : yearB === UNKNOWN_YEAR
          ? -1
          : Number(yearB) - Number(yearA),
  );
  return (
    <section className="flex flex-col gap-10 md:gap-24">
      {sortedPaintings.map(([year, paintings]) =>
        paintings == null || paintings.length === 0 ? null : (
          <section
            key={`portfolio-subsection-${year}`}
            className="flex flex-col gap-10 md:gap-18"
          >
            <Heading
              subheading={year === UNKNOWN_YEAR ? "Pozostałe" : year}
              thin
              className="max-md:justify-center"
            />
            <ul className="grid grid-cols-1 gap-4 md:gap-10 lg:grid-cols-2 lg:gap-16">
              {paintings.map((painting) => (
                <li
                  key={painting.id}
                  className={cn("flex flex-col gap-2", {
                    "mx-auto": painting.id === 660,
                    "col-span-2": (painting.columns || 1) > 1,
                  })}
                  style={{
                    gridRowEnd: `span ${painting.rows || 1}`,
                  }}
                >
                  <h4 className="my-4 text-center text-lg font-medium max-md:font-semibold sm:text-2xl">
                    {getPaintingTitle(painting)}
                  </h4>
                  <PortfolioCard
                    painting={painting}
                    className="max-h-200"
                    width={700}
                    height={600}
                  />
                </li>
              ))}
            </ul>
          </section>
        ),
      )}
    </section>
  );
}
