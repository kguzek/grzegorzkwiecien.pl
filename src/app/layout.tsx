import type { Metadata } from "next";
import { Cagliostro, Cormorant_Garamond } from "next/font/google";

import { Navbar } from "@/components/navbar";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

import "./globals.css";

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
          "mb-16 font-sans antialiased",
        )}
      >
        <Providers>
          <Navbar />
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
