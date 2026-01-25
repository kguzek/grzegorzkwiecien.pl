import Image, { StaticImageData } from "next/image";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Heading } from "../heading";

export function AboutSection({
  className,
  image,
  alt,
  heading,
  children,
}: {
  className?: string;
  image: StaticImageData;
  alt: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex w-fit gap-10 max-lg:flex-col max-lg:items-center md:gap-14 lg:gap-18",
        className,
      )}
    >
      <section className="flex w-min flex-col items-center gap-2 lg:mt-20 lg:gap-4">
        <Heading heading={heading} className="whitespace-nowrap italic" />
        <p className="text-center md:text-lg lg:text-xl">{children}</p>
      </section>
      <Image src={image} alt={alt} />
    </div>
  );
}
