import { useQuery } from "@tanstack/react-query";

import { getImageUrl } from "@/api/get-image-url";
import { fetchPageContent, usesCms } from "@/api/page-content";
import type { PageContent } from "@/api/page-content";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PaddingWrapper } from "@/components/padding-wrapper";
import { PaintingPage, Portfolio } from "@/components/portfolio";
import { SINGLE_PAINTING_SIZE } from "@/components/portfolio/constants";
import { Providers } from "@/components/providers";
import { Spinner } from "@/components/spinner";
import { Toaster } from "@/components/ui/sonner";
import { PathnameContext } from "@/i18n/navigation";
import { useBrowserLocation } from "@/lib/use-browser-location";
import DataProtection from "@/pages/data-protection";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import { DEFAULT_CATEGORY_ID, matchRoute } from "@/routes";
import type { PageRoute } from "@/routes";

export interface SiteSnapshot {
  route: PageRoute;
  content?: PageContent;
}

function Page({ route, content }: SiteSnapshot) {
  const { data, isPending } = useQuery({
    queryKey: ["page-content", route.locale, route.pathname],
    queryFn: ({ signal }) => fetchPageContent(route, signal),
    enabled: usesCms(route),
    initialData: content,
    refetchOnMount: "always",
    staleTime: 300_000,
    retry: false,
  });

  if (usesCms(route) && !data) {
    return isPending ? <Spinner className="mx-auto mt-40" /> : <NotFound />;
  }

  switch (route.page) {
    case "home":
      return (
        <Home
          sections={data?.sections ?? []}
          paintings={data?.paintings ?? []}
        />
      );
    case "about":
      return <About sections={data?.sections ?? []} />;
    case "contact":
      return <Contact />;
    case "portfolio":
    case "category": {
      const id = route.page === "category" ? route.id : DEFAULT_CATEGORY_ID;
      const categories = data?.categories ?? [];
      const selectedCategory = categories.find(
        (category) => category.id === id,
      );
      return selectedCategory ? (
        <main>
          <Portfolio
            categories={categories}
            selectedCategory={selectedCategory}
            paintings={data?.paintings ?? []}
          />
        </main>
      ) : (
        <NotFound />
      );
    }
    case "painting": {
      const painting = data?.paintings?.[0];
      return painting ? (
        <PaintingPage
          painting={painting}
          previewImageUrl={getImageUrl(
            painting.image,
            SINGLE_PAINTING_SIZE.preview,
          )}
          fullSizeImageUrl={getImageUrl(painting.image)}
        />
      ) : (
        <NotFound />
      );
    }
    case "data-protection":
      return <DataProtection />;
    case "privacy-policy":
      return <PrivacyPolicy />;
    case "terms-of-service":
      return <TermsOfService />;
    case "not-found":
      return <NotFound />;
  }
}

export function Site({ route: initialRoute, content }: SiteSnapshot) {
  const location = useBrowserLocation();
  // A localized static 404 also serves as a route shell for new CMS IDs.
  // Read its real URL after hydration so the static 404 markup can hydrate.
  const route =
    initialRoute.page === "not-found" && location
      ? matchRoute(new URL(location).pathname)
      : initialRoute;
  const page = <Page route={route} content={content} />;

  return (
    <Providers locale={route.locale}>
      <PathnameContext.Provider value={route.pathname}>
        <Navbar locale={route.locale} />
        {route.page === "home" || route.page === "not-found" ? (
          page
        ) : (
          <PaddingWrapper className="mt-24">{page}</PaddingWrapper>
        )}
        <Footer />
        <Toaster />
      </PathnameContext.Provider>
    </Providers>
  );
}
