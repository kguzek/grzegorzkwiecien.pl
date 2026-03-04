import type { z } from "zod";

import type { contactFormSchema } from "./contact-form-schema";

export type ContactFormValues = z.infer<typeof contactFormSchema>;
