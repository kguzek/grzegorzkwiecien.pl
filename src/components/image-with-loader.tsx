"use client";

import type { ImageProps } from "next/image";
import Image from "next/image";
import { useState } from "react";

import { Spinner } from "./spinner";

export function ImageWithLoader({
  onLoad,
  alt,
  type = "spinner",
  ...props
}: ImageProps & { type?: "skeleton" | "spinner" }) {
  const [isLoadingImage, setIsLoadingImage] = useState(true);
  return (
    <>
      <Image
        {...props}
        alt={alt}
        onLoad={(event_) => {
          setIsLoadingImage(false);
          onLoad?.(event_);
        }}
      />
      {isLoadingImage ? (
        type === "skeleton" ? (
          <div className="bg-foreground/30 absolute grid h-11/12 w-full animate-pulse place-items-center" />
        ) : (
          <Spinner className="absolute" />
        )
      ) : null}
    </>
  );
}
