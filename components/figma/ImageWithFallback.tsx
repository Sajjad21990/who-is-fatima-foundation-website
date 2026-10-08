"use client";

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

const ERROR_IMG_SRC = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"%3E%3Crect width="1200" height="800" fill="%23f3f4f6"/%3E%3Cpath d="m400 500 150-160 100 100 80-80 120 140" fill="none" stroke="%239ca3af" stroke-width="12"/%3E%3C/svg%3E';

type Props = Omit<ImageProps, 'src' | 'alt'> & { src?: string; alt?: string };

/** Responsive optimization and lazy loading shared by public image cards. */
export function ImageWithFallback({ src, alt = '', width = 1200, height = 800, sizes = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw', onError, ...props }: Props) {
  const [failedSource, setFailedSource] = useState<string>();
  const hasFailed = !src || failedSource === src;

  return (
    <Image
      {...props}
      src={hasFailed ? ERROR_IMG_SRC : src}
      alt={hasFailed ? `${alt ? `${alt}: ` : ''}image unavailable` : alt}
      width={props.fill ? undefined : width}
      height={props.fill ? undefined : height}
      sizes={sizes}
      unoptimized={hasFailed || props.unoptimized}
      onError={(event) => { setFailedSource(src); onError?.(event); }}
    />
  );
}
