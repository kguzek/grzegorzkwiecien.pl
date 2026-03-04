import { z } from "zod";

const requiredStringSchema = z
  .string()
  .min(1, { message: "Pole jest wymagane" });

export const contactFormSchema = z.object({
  name: requiredStringSchema,
  email: z.email({ message: "Nieprawidłowy adres email" }),
  phone: requiredStringSchema,
  message: requiredStringSchema
    .min(20, {
      message: "Należy wpisać co najmniej 20 znaków",
    })
    .max(300, { message: "Przekroczono limit 300 znaków" }),
});
