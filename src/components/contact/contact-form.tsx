import { Suspense } from "react";

import { Spinner } from "../spinner";
import { ContactFormInner } from "./contact-form-inner";

export function ContactForm() {
  return (
    <Suspense
      fallback={
        <div className="grid h-200 w-full place-items-center">
          <Spinner />
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
