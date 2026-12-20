import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useTranslations } from "use-intl";

import { Heading } from "@/components/heading";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { PhoneInput } from "@/components/ui/phone-input";
import { Textarea } from "@/components/ui/textarea";
import { trackUnavailableAction } from "@/lib/analytics";
import { getPaintingTitle } from "@/lib/get-painting-title";
import { cn } from "@/lib/utils";

import { contactFormSchema } from "./contact-form-schema";
import { StyledInput } from "./styled-input";
import type { ContactFormValues } from "./types";

export function ContactFormInner({ location }: { location: string }) {
  const t = useTranslations("contact");
  const searchParams = location
    ? new URL(location).searchParams
    : new URLSearchParams();

  const prefillPaintingId = searchParams.get("paintingId");
  const prefillPaintingTitle = searchParams.get("paintingTitle") ?? "";
  const prefillPainting =
    prefillPaintingId == null
      ? null
      : {
          id: prefillPaintingId,
          description: prefillPaintingTitle ?? undefined,
        };
  const defaultContent =
    prefillPainting == null
      ? ""
      : t("inquiryPrefix", {
          paintingId: prefillPaintingId!,
          paintingTitle: getPaintingTitle(prefillPainting, false),
        });

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      content: defaultContent,
    },
  });
  return (
    <form
      onSubmit={form.handleSubmit(() => {
        toast.error(t("temporarilyUnavailable"));
        trackUnavailableAction("contact-form-submit");
      })}
    >
      <FieldSet className="w-full" disabled={!location}>
        <FieldLegend className="my-10 w-full">
          <Heading heading={t("orderPainting")} />
        </FieldLegend>
        <FieldDescription className="max-w-lg text-center text-lg">
          {t("orderPaintingDescription")}
        </FieldDescription>
        <FieldGroup className="grid grid-cols-1 gap-2 md:gap-4 lg:grid-cols-2 lg:gap-6">
          <FieldGroup className="gap-[inherit]!">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <StyledInput
                    {...field}
                    placeholder={t("namePlaceholder")}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <StyledInput
                    {...field}
                    type="email"
                    placeholder={t("emailPlaceholder")}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <PhoneInput
                    className={cn(
                      "border-foreground items-center rounded-lg border-2 outline-none",
                      fieldState.invalid
                        ? "border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40"
                        : "focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]",
                    )}
                    {...field}
                    placeholder={t("phonePlaceholder")}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <Controller
            name="content"
            control={form.control}
            render={({ field, fieldState }) => (
              <>
                <Field data-invalid={fieldState.invalid}>
                  <Textarea
                    className="border-foreground h-full rounded-xl border-2 lg:p-6"
                    {...field}
                    placeholder={t("contentPlaceholder")}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
                <div
                  className={cn("ml-auto lg:col-span-2", {
                    "text-destructive": field.value.length > 300,
                  })}
                >
                  {field.value.length}/300
                </div>
              </>
            )}
          />
        </FieldGroup>
        <Button
          className="bg-foreground cursor-pointer md:self-end md:rounded-xl md:px-10 md:py-6 lg:text-lg"
          type="submit"
        >
          {t("submit")}
        </Button>
      </FieldSet>
    </form>
  );
}
