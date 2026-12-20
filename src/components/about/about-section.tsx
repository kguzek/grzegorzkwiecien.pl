import { useTranslations } from "use-intl";

import { getImageUrl } from "@/api/get-image-url";
import { Heading } from "@/components/heading";
import { SeeMore } from "@/components/navigation-links";
import { cn } from "@/lib/utils";
import { AboutSectionData } from "@/types/backend";

import { HomepageHeading } from "../homepage";

export function AboutSection({
  className,
  section,
  isPreview = false,
}: {
  className?: string;
  section: AboutSectionData;
  isPreview?: boolean;
}) {
  const t = useTranslations("about");

  return (
    <div
      className={cn(
        "flex w-fit gap-10 max-lg:flex-col max-lg:items-center md:gap-14 lg:gap-18",
        className,
      )}
    >
      {isPreview ? (
        <HomepageHeading className="max-lg:mt-5 lg:absolute lg:left-0 lg:mt-10">
          {t("title")}
        </HomepageHeading>
      ) : null}
      <section
        className={cn(
          "flex w-min flex-col items-center gap-2 md:gap-4 lg:mt-20 lg:gap-8",
          { "lg:mt-40": isPreview },
        )}
      >
        <Heading
          heading={section.heading}
          className="whitespace-nowrap italic"
        />
        <div
          className="md:text-lg lg:text-xl"
          dangerouslySetInnerHTML={{ __html: section.content }}
        />
        {isPreview ? <SeeMore className="self-end" href="/about" /> : null}
      </section>
      <img
        src={getImageUrl(section.image, 800)}
        alt={section.imageAlt}
        width={400}
        height={500}
        className="object-cover"
        loading={isPreview ? "lazy" : "eager"}
        fetchPriority={isPreview ? "auto" : "high"}
      />
    </div>
  );
}
