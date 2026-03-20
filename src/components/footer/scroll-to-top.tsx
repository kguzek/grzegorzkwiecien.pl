"use client";
import { ArrowUp } from "lucide-react";

import { Button } from "../ui/button";

export function ScrollToTop() {
  return (
    <Button
      variant="link"
      className="cursor-pointer"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      Powrót na górę <ArrowUp />
    </Button>
  );
}
