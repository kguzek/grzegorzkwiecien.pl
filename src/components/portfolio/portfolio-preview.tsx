import Link from "next/link";

import { PageTitle } from "../page-title";
import { Section } from "../section";
import { Button } from "../ui/button";
import { WIP } from "../wip";

export function PortfolioPreview() {
  return (
    <Section
      id="portfolio-preview"
      className="mb-20 flex flex-col items-start gap-4"
    >
      <PageTitle>Portfolio</PageTitle>
      <WIP />
      <Button asChild variant="link" className="px-0">
        <Link href="/portfolio">Pokaż więcej</Link>
      </Button>
    </Section>
  );
}
