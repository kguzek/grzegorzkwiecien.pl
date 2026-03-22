import type { Metadata } from "next";
import { Cagliostro, Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

import "./globals.css";

const ysabeauOffice = localFont({
  src: [
    {
      path: "./fonts/YsabeauOffice-VariableFont_wght.ttf",
      style: "normal",
    },
    {
      path: "./fonts/YsabeauOffice-Italic-VariableFont_wght.ttf",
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

export const metadata: Metadata = {
  title: "Grzegorz Kwiecień - Portfolio",
  description: "Odkryj lokalną sztukę. Malarstwo z serca.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          cormorantGaramond.variable,
          cagliostro.variable,
          ysabeauOffice.className,
          "mb-16 font-sans font-[550] antialiased",
        )}
      >
        <Providers>
          <Navbar />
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
