"use client";
import { ArrowUp } from "lucide-react";

import { scrollToTop } from "@/lib/scroll-to-top";

import { Button } from "../ui/button";

export function ScrollToTop() {
  return (
    <Button variant="link" className="cursor-pointer" onClick={scrollToTop}>
      Powrót na górę <ArrowUp />
    </Button>
  );
}
