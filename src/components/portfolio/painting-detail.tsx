import type { ReactNode } from "react";

export function PaintingDetail({
  label,
  value,
  unknownValue = "nieznany",
}: {
  label: string;
  value: ReactNode;
  unknownValue?: ReactNode;
}) {
  return (
    <p>
      {label}:{" "}
      {value ?? (
        <span className="text-muted-foreground italic">{unknownValue}</span>
      )}
    </p>
  );
}
