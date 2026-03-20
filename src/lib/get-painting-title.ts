import { Painting } from "@/types";

export const getPaintingTitle = (
  painting: Pick<Painting, "description"> &
    (Pick<Painting, "id"> | { id: string }),
  usePaintingId = true,
) => painting.description || (usePaintingId ? `#${painting.id}` : "brak opisu");
