import { getPaintings } from "@/api/get-paintings";

import { PaintingCard } from "./painting-card";

export async function Portfolio() {
  const paintings = await getPaintings();

  return (
    <ul className="flex flex-wrap justify-center gap-10">
      {paintings.map((painting) => (
        <li key={painting.id}>
          <PaintingCard painting={painting} />
        </li>
      ))}
    </ul>
  );
}
