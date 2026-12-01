import React from 'react';
import prisma from '@/lib/prisma';
import { SITE_IMAGES } from '@/lib/site-data';
import { MediaManager } from '@/components/admin/media-manager';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const builtinGallery = [
    { title: 'Brand Logo', url: '/logo.png', folder: 'brand' },
    { title: 'Hero Feature Engineer', url: SITE_IMAGES.hero, folder: 'hero' },
    { title: 'About Laboratory', url: SITE_IMAGES.about, folder: 'about' },
    { title: 'Corporate Office', url: SITE_IMAGES.vision, folder: 'office' },
    ...Object.entries(SITE_IMAGES.services).map(([k, url]) => ({
      title: `Service: ${k}`,
      url,
      folder: 'services',
    })),
  ];

  return <MediaManager initialMedia={media} builtinGallery={builtinGallery} />;
}
