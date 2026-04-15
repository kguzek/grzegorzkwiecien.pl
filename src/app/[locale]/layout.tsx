import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Cagliostro, Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import Script from "next/script";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { WEBSITE_URL } from "@/constants";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

import "../globals.css";

const ysabeauOffice = localFont({
  src: [
    {
      path: "../fonts/YsabeauOffice-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "../fonts/YsabeauOffice-Italic-VariableFont_wght.ttf",
      style: "italic",
    },
  ],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
});

const cagliostro = Cagliostro({
  variable: "--font-cagliostro",
  subsets: ["latin"],
  weight: "400",
});

const WEBSITE_DESCRIPTION =
  "Portfolio Grzegorza Kwietna obejmuje malarstwo z lat 1990–2020: obrazy olejne oraz prace w różnych technikach na płótnie i innych podłożach, ukazujące różnorodność stylów artysty.";

export const metadata: Metadata = {
  title: "Grzegorz Kwiecień - Malarstwo z serca | Portfolio",
  description:
    "Portfolio Grzegorza Kwietna: obrazy olejne i inne techniki malarskie na płótnie i różnych podłożach z lat 1990–2020, unikalne prace artystyczne.",
  metadataBase: new URL(WEBSITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Grzegorz Kwiecień - Malarstwo z serca | Portfolio",
    description: WEBSITE_DESCRIPTION,
    url: "/",
    siteName: "Grzegorz Kwiecień Malarstwo",
    locale: "pl_PL",
    type: "website",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} className="scroll-smooth">
      <body
        className={cn(
          cormorantGaramond.variable,
          cagliostro.variable,
          ysabeauOffice.className,
          "mb-16 font-sans font-[550] antialiased",
        )}
      >
        <Providers>
          <Navbar locale={locale} />
          {children}
          <Footer />
          <Toaster />
        </Providers>
      </body>
      <Script
        defer
        src="https://analytics.guzek.uk/script.js"
        data-website-id="2cc11f05-ab85-4a88-8e3f-9b4cc2b0403a"
      ></Script>
    </html>
  );
}
