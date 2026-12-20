import "@fontsource-variable/cormorant-garamond/wght.css";
import { createRoot, hydrateRoot } from "react-dom/client";

import { matchRoute } from "@/routes";
import { Site } from "@/site";
import type { SiteSnapshot } from "@/site";

import "./app/globals.css";

const root = document.getElementById("root")!;
const snapshot = document.getElementById("site-snapshot");

const route = matchRoute(window.location.pathname);
if (/^\/(en|pl)(\/|$)/.test(window.location.pathname)) {
  document.cookie = `NEXT_LOCALE=${route.locale}; Path=/; SameSite=Lax`;
}

if (snapshot) {
  const props: SiteSnapshot = JSON.parse(snapshot.textContent!);
  hydrateRoot(root, <Site {...props} />);
} else {
  document.documentElement.lang = route.locale;
  createRoot(root).render(<Site route={route} />);
}
