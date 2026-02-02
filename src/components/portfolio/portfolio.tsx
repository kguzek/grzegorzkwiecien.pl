import { getPaintings } from "@/api/get-paintings";

import { Heading } from "../heading";
import { PageTitle } from "../page-title";
import { Section } from "../section";
import { PaintingCard } from "./painting-card";

export async function Portfolio() {
  const paintings = await getPaintings();

  return (
    <Section id="portfolio">
      <PageTitle>Portfolio</PageTitle>
      <Heading
        heading="Malarstwo"
        subheading="1990 - 2020"
        className="mt-2 sm:gap-4 md:gap-10 lg:ml-24 lg:gap-18"
      />
      <ul className="flex flex-wrap justify-center gap-6">
        {paintings.map((painting) => (
          <li key={painting.id}>
            <PaintingCard painting={painting} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
