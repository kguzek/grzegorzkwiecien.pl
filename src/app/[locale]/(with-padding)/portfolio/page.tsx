import PortfolioCategoryPage from "./category/[category]/page";

const DEFAULT_PORTFOLIO_CATEGORY = "2"; // pejzaż

export default function PortfolioPage() {
  return (
    <PortfolioCategoryPage
      params={Promise.resolve({ category: DEFAULT_PORTFOLIO_CATEGORY })}
      searchParams={Promise.resolve({})}
    />
  );
}
