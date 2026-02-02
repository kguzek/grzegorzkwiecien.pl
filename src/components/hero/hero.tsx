import Image from "next/image";

import backgroundImage from "@/assets/background.jpg";

import { Section } from "../section";

export function Hero() {
  return (
    <Section id="hero" className="relative flex h-dvh">
      <div className="grid flex-1 place-items-center">
        <div className="flex flex-col gap-1 max-md:items-center">
          <h1 className="font-accent mr-4 text-7xl leading-none font-bold italic md:text-[128px]">
            Malarstwo
          </h1>
          <h2 className="text-3xl md:ml-24 md:text-6xl lg:ml-48">
            Grzegorz Kwiecień
          </h2>
        </div>
      </div>
      <Image
        src={backgroundImage}
        alt="painting of clothes"
        className="absolute inset-0 -z-10 size-full object-cover opacity-50"
      />
    </Section>
  );
}
