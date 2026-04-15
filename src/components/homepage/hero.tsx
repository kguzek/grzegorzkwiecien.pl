import { getTranslations } from "next-intl/server";
import Image from "next/image";

import backgroundImage from "@/assets/background.jpg";

import { Section } from "../section";

export async function Hero() {
  const t = await getTranslations("homepage");

  return (
    <Section id="hero" className="relative flex h-dvh">
      <header className="grid flex-1 place-items-center">
        <h1 className="flex flex-col gap-1 max-md:items-center">
          <span className="font-accent mr-4 text-7xl leading-none font-bold italic md:text-[128px]">
            {t("painting")}
          </span>
          <span className="text-3xl font-[550] md:ml-24 md:text-6xl lg:ml-48">
            {t("artistName")}
          </span>
        </h1>
      </header>
      <Image
        src={backgroundImage}
        alt={t("paintingOfClothes")}
        className="absolute inset-0 -z-10 size-full object-cover opacity-50"
        preload
      />
    </Section>
  );
}
