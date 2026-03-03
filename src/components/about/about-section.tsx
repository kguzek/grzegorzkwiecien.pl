import Image from "next/image";

import { getImageUrl } from "@/api/get-image-url";
import { Heading } from "@/components/heading";
import { SeeMore } from "@/components/navigation-links";
import { cn } from "@/lib/utils";
import { AboutSectionData } from "@/types/backend";

export function AboutSection({
  className,
  section,
  showSeeMore = false,
}: {
  className?: string;
  section: AboutSectionData;
  showSeeMore?: boolean;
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
          className="md:text-lg lg:text-xl"
          dangerouslySetInnerHTML={{ __html: section.content }}
        />
        {showSeeMore ? <SeeMore className="self-end" href="/about" /> : null}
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
