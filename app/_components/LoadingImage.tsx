"use client";

import { cn } from "@/lib/utils";
import Image, { ImageProps } from "next/image";
import { useState } from "react";

export default function LoadingImage({
  className,
  onLoad,
  alt,
  unoptimized,
  ...props
}: ImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  // Remote images (TMDB posters, YouTube thumbnails) already come sized from their own CDNs, so
  // they skip the optimizer, which on Cloudflare would cost a Worker request per image.
  const remote =
    typeof props.src === "string" && /^https?:\/\//.test(props.src);
  return (
    <Image
      alt={alt}
      unoptimized={unoptimized ?? remote}
      onLoad={(event) => {
        setImageLoaded(true);
        onLoad?.(event);
      }}
      className={cn(
        className,
        "transition-opacity duration-500 ease-in-out",
        !imageLoaded && "opacity-0",
      )}
      {...props}
    />
  );
}
