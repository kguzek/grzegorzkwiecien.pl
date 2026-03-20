import { cn } from "@/lib/utils";

import { Bar } from "./bar";

export function Heading({
  heading,
  subheading,
  thin,
  className,
}: {
  heading?: string;
  subheading?: string;
  thin?: boolean;
  className?: string;
}) {
  const bar = <Bar thin={thin} />;
  return (
    <header
      className={cn(
        "flex w-full items-center gap-2 max-sm:justify-center lg:gap-4",
        className,
      )}
    >
      {bar}
      <div className="flex flex-col items-center">
        {heading == null ? null : (
          <h2 className="text-2xl font-semibold sm:text-4xl">{heading}</h2>
        )}
        {subheading == null ? null : <h3 className="text-2xl">{subheading}</h3>}
      </div>
      {bar}
    </header>
  );
}
