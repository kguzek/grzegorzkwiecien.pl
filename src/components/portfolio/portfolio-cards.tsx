"use client";
import Image from "next/image";
import Link from "next/link";

import { PaintingWithUrl } from "@/types";

import { Heading } from "../heading";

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
            className="flex flex-col gap-10 md:gap-24"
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
                  style={{
                    gridRowEnd: `span ${painting.rows || 1}`,
                    // gridColumnEnd: `span ${painting.columns || 1}`,
                  }}
                >
                  <Link href={`/portfolio/painting/${painting.id}`}>
                    <Image
                      alt={painting.description || "obraz bez opisu"}
                      src={painting.imageUrl}
                      width={1600}
                      height={800}
                      className="size-full max-h-200 object-contain"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ),
      )}
    </section>
  );
}
