import Image from "next/image";

import { getImageUrl } from "@/api/get-image-url";
import { cn } from "@/lib/utils";
import { AboutSectionData } from "@/types/backend";

import { Heading } from "../heading";

export function AboutSection({
  className,
  section,
}: {
  className?: string;
  section: AboutSectionData;
}) {
  return (
    <div
      className={cn(
        "flex w-fit gap-10 max-lg:flex-col max-lg:items-center md:gap-14 lg:gap-18",
        className,
      )}
    >
      <section className="flex w-min flex-col items-center gap-2 lg:mt-20 lg:gap-4">
        <Heading
          heading={section.heading}
          className="whitespace-nowrap italic"
        />
        <div
          className="text-center md:text-lg lg:text-xl"
          dangerouslySetInnerHTML={{ __html: section.content }}
        />
      </section>
      <Image
        src={getImageUrl(section.image)}
        alt={section.imageAlt}
        width={400}
        height={500}
        className="object-cover"
      />
    </div>
  );
}
