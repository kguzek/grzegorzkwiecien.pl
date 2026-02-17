import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PaintingWithUrl } from "@/types";

export function PaintingDialog({
  painting,
  isOpen,
  setIsOpen,
}: {
  painting: PaintingWithUrl | null;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) {
  const paints =
    painting == null
      ? []
      : painting.paints.map((paint) => paint.Paints_id.name);
  const material = painting?.material.name ?? "nieznany materiał";
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="w-full sm:w-fit md:max-w-[unset]">
        <DialogHeader>
          <DialogTitle>
            {painting?.description || "Obraz bez opisu"}{" "}
            {painting?.year ? `(${painting.year})` : null}
          </DialogTitle>
          <DialogDescription>
            Materiał: {material}, farby: {paints.join(", ")}
          </DialogDescription>
        </DialogHeader>
        {painting == null ? null : (
          <Image
            alt={painting.description || "obraz bez opisu"}
            src={painting.imageUrl}
            width={1600}
            height={800}
            className="size-full max-h-200 object-contain"
          />
        )}
        {painting?.year}
        {/* {painting?.id} */}
      </DialogContent>
    </Dialog>
  );
}
