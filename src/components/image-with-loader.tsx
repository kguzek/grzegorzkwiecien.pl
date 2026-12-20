import type { ComponentProps } from "react";
import { useEffect, useRef, useState } from "react";

import { Spinner } from "./spinner";

export function ImageWithLoader({
  onLoad,
  onError,
  src,
  alt,
  type = "spinner",
  ...props
}: ComponentProps<"img"> & { type?: "skeleton" | "spinner" }) {
  const [loadedSrc, setLoadedSrc] = useState<string>();
  const image = useRef<HTMLImageElement>(null);

  // The static document's image can finish loading before React hydrates.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (image.current?.complete) setLoadedSrc(src);
    });
    return () => cancelAnimationFrame(frame);
  }, [src]);
  return (
    <>
      <img
        {...props}
        alt={alt}
        src={src}
        ref={image}
        loading={props.loading ?? "lazy"}
        onError={(event) => {
          setLoadedSrc(src);
          onError?.(event);
        }}
        onLoad={(event_) => {
          setLoadedSrc(src);
          onLoad?.(event_);
        }}
      />
      {loadedSrc !== src ? (
        type === "skeleton" ? (
          <div className="image-loading bg-foreground/30 pointer-events-none absolute grid h-11/12 w-full animate-pulse place-items-center motion-reduce:animate-none" />
        ) : (
          <Spinner className="image-loading pointer-events-none absolute" />
        )
      ) : null}
    </>
  );
}
