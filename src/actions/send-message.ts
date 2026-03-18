"use server";

import { fetchData } from "@/api/fetch-data";
import type { ContactFormValues } from "@/components/contact/types";
import { MAILER_API_KEY } from "@/constants";

export const sendMessage = async (values: ContactFormValues) => {
  await fetchData({
    endpoint: "Messages",
    options: {
      method: "POST",
      body: JSON.stringify(values),
      headers: {
        Authorization: `Bearer ${MAILER_API_KEY}`,
      },
    },
  });
};
