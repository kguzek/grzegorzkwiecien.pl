import { z } from "zod";

import { paintingSchema } from "@/schemas/painting-schema";

import { fetchData } from "./fetch-data";

export const getPaintings = () =>
  fetchData(
    "Paintings?fields=*,category.*,material.*,paints.Paints_id.*",
    z.array(paintingSchema),
  );
