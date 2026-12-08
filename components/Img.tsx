"use client";
import { useState } from "react";
// Renders /public/images/<src>; hides itself if the file is missing so the gradient behind shows.
// Pass object-contain / object-bottom etc. in className to override the default object-cover.
export default function Img({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  const fit = /object-(contain|cover)/.test(className) ? "" : "object-cover";
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={`/images/${src}`}
      alt={alt}
      onError={() => setOk(false)}
      className={`absolute inset-0 h-full w-full ${fit} ${className}`}
    />
  );
}
