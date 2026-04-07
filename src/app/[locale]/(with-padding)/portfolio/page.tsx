import PortfolioCategoryPage from "./category/[category]/page";

const DEFAULT_PORTFOLIO_CATEGORY = "2"; // pejzaż

export default function PortfolioPage({
  params,
  searchParams,
}: PageProps<"/[locale]/portfolio">) {
  return (
    <PortfolioCategoryPage
      params={params.then((p) => ({
        ...p,
        category: DEFAULT_PORTFOLIO_CATEGORY,
      }))}
      searchParams={searchParams}
    />
  );
}
