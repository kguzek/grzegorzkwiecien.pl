"use client";
import { ExternalLink, LinkIcon } from "lucide-react";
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
                  className="flex flex-col gap-2"
                  style={{
                    gridRowEnd: `span ${painting.rows || 1}`,
                    // gridColumnEnd: `span ${painting.columns || 1}`,
                  }}
                >
                  <article className="relative size-full">
                    <h4 className="mb-2 flex gap-2 text-lg md:text-xl lg:mb-4">
                      Obraz #{painting.id}
                    </h4>
                    <Link
                      href={`/portfolio/painting/${painting.id}`}
                      className="group size-fit"
                    >
                      <Image
                        alt={painting.description || "obraz bez opisu"}
                        src={painting.imageUrl}
                        width={700}
                        height={600}
                        className="max-h-200 object-cover transition-opacity group-hover:opacity-50"
                      />
                      <div className="absolute inset-0 m-auto size-fit opacity-0 transition-opacity group-hover:opacity-100 md:text-lg">
                        {painting.description ?? (
                          <span className="italic">brak opisu</span>
                        )}
                        ,{" "}
                        {painting.year ?? (
                          <span className="italic">nieznany rok</span>
                        )}
                        ,{" "}
                        {painting.paints.length === 0 ? null : (
                          <>
                            {painting.paints
                              .map((paint) => paint.Paints_id.name)
                              .join(" + ")}
                            ,{" "}
                          </>
                        )}
                        {painting.material.name}
                      </div>
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        ),
      )}
    </section>
  );
}
