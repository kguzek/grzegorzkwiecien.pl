import { ArrowLeft, CircleX } from "lucide-react";
import { getTranslations } from "next-intl/server";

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

export default async function NotFound() {
  const t = await getTranslations("common.notFound");

  return (
    <Empty className="mt-40">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CircleX />
        </EmptyMedia>
        <EmptyTitle>{t("title")}</EmptyTitle>
        <EmptyDescription>{t("description")}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="link" asChild>
          <Link href="/" className="text-muted-foreground">
            <ArrowLeft /> {t("backToHomepage")}
          </Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
