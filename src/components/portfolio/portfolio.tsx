import { getPaintings } from "@/api/get-paintings";

import { PaintingCard } from "./painting-card";

export async function Portfolio() {
  const paintings = await getPaintings();

  return (
    <div>
      {paintings.map((painting) => (
        <PaintingCard key={painting.id} painting={painting} />
      ))}
    </div>
  );
}
