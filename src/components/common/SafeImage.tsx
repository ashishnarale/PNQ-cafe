"use client";

import { useEffect, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { FALLBACK_IMAGE } from "@/config/images";

type SafeImageProps = Omit<ImageProps, "onError">;

/**
 * next/image wrapper that falls back to a local cafe placeholder
 * when a remote (or any) source fails to load.
 */
export function SafeImage({ src, alt, ...rest }: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <Image
      {...rest}
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (currentSrc !== FALLBACK_IMAGE) {
          setCurrentSrc(FALLBACK_IMAGE);
        }
      }}
    />
  );
}
