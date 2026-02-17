import { RedirectType, redirect } from "next/navigation";

export default function PortfolioPage() {
  redirect("/portfolio/category/1", RedirectType.replace);
}
