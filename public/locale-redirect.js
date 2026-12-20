(() => {
  const { pathname, search, hash } = location;
  if (/^\/(en|pl)(\/|$)/.test(pathname) || pathname.includes(".")) return;

  const cookieLocale = /(?:^|;\s*)NEXT_LOCALE=(en|pl)(?:;|$)/.exec(
    document.cookie,
  )?.[1];
  const browserLocale = navigator.languages
    .map((language) => language.toLowerCase().split("-")[0])
    .find((language) => language === "en" || language === "pl");
  const locale = cookieLocale ?? browserLocale ?? "pl";
  const path = pathname === "/" ? "" : pathname;
  location.replace(`/${locale}${path}${search}${hash}`);
})();
