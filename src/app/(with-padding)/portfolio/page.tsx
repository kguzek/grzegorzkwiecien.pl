import { Heading } from "@/components/heading";
import { PageTitle } from "@/components/page-title";
import { Portfolio } from "@/components/portfolio";

export default function PortfolioPage() {
  return (
    <main>
      <PageTitle>Portfolio</PageTitle>
      <Heading
        heading="Malarstwo"
        subheading="1990 - 2020"
        className="mt-2 sm:gap-4 md:gap-10 lg:ml-24 lg:gap-18"
      />
      <Portfolio />
    </main>
  );
}
