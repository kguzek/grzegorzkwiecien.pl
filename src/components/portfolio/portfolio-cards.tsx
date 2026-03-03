"use client";
import Image from "next/image";
import Link from "next/link";

import { PaintingWithUrl } from "@/types";

export function PortfolioCards({
  paintings,
}: {
  paintings: PaintingWithUrl[];
}) {
  return (
    <>
      <ul className="grid grid-cols-1 place-items-center gap-4 md:gap-10 lg:grid-cols-2">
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
    </>
  );
}
