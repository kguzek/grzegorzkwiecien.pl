"use client";
import { useState } from "react";

import { PaintingWithUrl } from "@/types";

import { PaintingCard } from "./painting-card";
import { PaintingDialog } from "./painting-dialog";

export function PortfolioCards({
  paintings,
}: {
  paintings: PaintingWithUrl[];
}) {
  const [selectedPainting, setSelectedPainting] =
    useState<PaintingWithUrl | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <>
      <PaintingDialog
        painting={selectedPainting}
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
      />
      <ul className="grid grid-cols-1 place-items-center gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {paintings.map((painting) => (
          <li
            key={painting.id}
            style={{
              gridRowEnd: `span ${painting.rows || 1}`,
              // gridColumnEnd: `span ${painting.columns || 1}`,
            }}
          >
            <button
              onClick={() => {
                setIsDialogOpen(true);
                setSelectedPainting(painting);
              }}
              className="cursor-pointer"
            >
              <PaintingCard painting={painting} />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
