import { getImageUrl } from "@/api/get-image-url";
import { getPaintings } from "@/api/get-paintings";

import { Heading } from "../heading";
import { PageTitle } from "../page-title";
import { Section } from "../section";
import { PortfolioCards } from "./portfolio-cards";

export async function Portfolio() {
  const paintings = await getPaintings();
  const paintingsWithUrl = paintings.map((painting) => ({
    ...painting,
    imageUrl: getImageUrl(painting.image),
  }));

  return (
    <Section id="portfolio">
      <PageTitle>Portfolio</PageTitle>
      <Heading
        heading="Malarstwo"
        subheading="1990 - 2020"
        className="mt-2 sm:gap-4 md:gap-10 lg:ml-24 lg:gap-18"
      />
      <PortfolioCards paintings={paintingsWithUrl} />
    </Section>
  );
}
