"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { sendMessage } from "@/actions/send-message";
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
import { getPaintingTitle } from "@/lib/get-painting-title";
import { cn } from "@/lib/utils";

import { contactFormSchema } from "./contact-form-schema";
import { StyledInput } from "./styled-input";
import type { ContactFormValues } from "./types";

export function ContactFormInner() {
  const submit = useMutation({
    mutationKey: ["contact-form-submit"],
    mutationFn: async (values: ContactFormValues) => {
      await sendMessage(values);
      form.reset();
      return null;
    },
  });
  const searchParams = useSearchParams();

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
      : `Zapytanie dotyczące obrazu: ${prefillPaintingId} (${getPaintingTitle(prefillPainting, false)}): `;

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
      onSubmit={form.handleSubmit((values) =>
        toast.promise(submit.mutateAsync(values), {
          loading: "Trwa przesyłanie...",
          success: "Formularz przesłany pomyślnie!",
          error: "Nastąpił błąd podczas przesyłania formularza",
        }),
      )}
    >
      <FieldSet className="w-full">
        <FieldLegend className="my-10 w-full">
          <Heading heading="Zamów obraz" />
        </FieldLegend>
        <FieldDescription className="max-w-lg text-center text-lg">
          Każdy obraz tworzę z myślą o konkretnej osobie. W formularzu opisz
          swoją wizję – temat, rozmiar, kolory i wszystkie ważne detale.
          Odpowiem jak najszybciej, aby omówić szczegóły współpracy.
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
                    placeholder="Imię i nazwisko"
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
                    placeholder="Adres email"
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
                    placeholder="Numer telefonu"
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
                    placeholder="Treść"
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
          Wyślij
        </Button>
      </FieldSet>
    </form>
  );
}
