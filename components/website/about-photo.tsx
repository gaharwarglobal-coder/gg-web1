'use client';

import React, { useState } from 'react';
import { SITE_IMAGES } from '@/lib/site-data';

interface AboutPhotoProps {
  src?: string;
  alt: string;
}

export function AboutPhoto({ src, alt }: AboutPhotoProps) {
  const [imgSrc, setImgSrc] = useState(src || SITE_IMAGES.about);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (imgSrc !== SITE_IMAGES.aboutFallback) {
          setImgSrc(SITE_IMAGES.aboutFallback);
        }
      }}
    />
  );
}
