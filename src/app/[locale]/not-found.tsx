import { ArrowLeft, CircleX } from "lucide-react";

import { Link } from "@/components/link";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function NotFound() {
  return (
    <Empty className="mt-40">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CircleX />
        </EmptyMedia>
        <EmptyTitle>Nie znaleziono</EmptyTitle>
        <EmptyDescription>
          Docelowa strona nie istnieje. Proszę upewnić się, że adres wpisany
          jest poprawnie.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="link" asChild>
          <Link href="/" className="text-muted-foreground">
            <ArrowLeft /> Powrót do strony głównej
          </Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
