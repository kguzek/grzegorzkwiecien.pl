import { cn } from "@/lib/utils";

import { Bar } from "./bar";

export function Heading({
  heading,
  subheading,
  className,
}: {
  heading: string;
  subheading?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Bar />
      <div className="flex flex-col items-center">
        <h2 className="text-2xl sm:text-4xl">{heading}</h2>
        {subheading == null ? null : <h3 className="text-2xl">{subheading}</h3>}
      </div>
      <Bar />
    </div>
  );
}
