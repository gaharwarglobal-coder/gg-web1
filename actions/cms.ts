'use server';

import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { DEFAULT_HOME_SECTIONS, DEFAULT_BLOG_POSTS_SEED, DEFAULT_SERVICES_SEED } from '@/lib/section-defaults';

function revalidateAllPublicAndAdmin() {
  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/services');
  revalidatePath('/industries');
  revalidatePath('/training');
  revalidatePath('/calendar');
  revalidatePath('/blog');
  revalidatePath('/news');
  revalidatePath('/faqs');
  revalidatePath('/docs');
  revalidatePath('/team');
  revalidatePath('/contact');
  revalidatePath('/admin/dashboard');
  revalidatePath('/admin/pages');
  revalidatePath('/admin/standards');
  revalidatePath('/admin/catalog');
  revalidatePath('/admin/services');
  revalidatePath('/admin/blogs');
  revalidatePath('/admin/team');
  revalidatePath('/admin/media');
}

export async function ensureHomePageExistsAndSynced(forceReset = false) {
  let home = await prisma.page.findUnique({
    where: { slug: 'home' },
    include: { sections: { orderBy: { order: 'asc' } } },
  });

  if (!home) {
    home = await prisma.page.create({
      data: {
        title: 'Home Page',
        slug: 'home',
        isPublished: true,
        isSystem: true,
        metaTitle: 'Gaharwar Global – Standards, Certification & Technical Inspection',
        metaDescription:
          'Independent standards, accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
      },
      include: { sections: { orderBy: { order: 'asc' } } },
    });
  }

  if (forceReset) {
    await prisma.pageSection.deleteMany({ where: { pageId: home.id } });
    for (const sec of DEFAULT_HOME_SECTIONS) {
      await prisma.pageSection.create({
        data: {
          pageId: home.id,
          name: sec.name,
          type: sec.type,
          order: sec.order,
          isVisible: sec.isVisible,
          config: sec.config,
        },
      });
    }
  } else {
    const existingTypes = new Set(home.sections.map((s) => s.type.toUpperCase()));
    let maxOrder = home.sections.reduce((max, s) => Math.max(max, s.order), 0);

    // Replace legacy old-template STATS/TESTIMONIALS if only old sections exist, or add missing ones
    for (const sec of DEFAULT_HOME_SECTIONS) {
      if (!existingTypes.has(sec.type.toUpperCase())) {
        maxOrder += 1;
        await prisma.pageSection.create({
          data: {
            pageId: home.id,
            name: sec.name,
            type: sec.type,
            order: maxOrder,
            isVisible: sec.isVisible,
            config: sec.config,
          },
        });
      }
    }
  }

  return prisma.page.findUnique({
    where: { id: home.id },
    include: { sections: { orderBy: { order: 'asc' } } },
  });
}

export async function syncWebsiteSectionsAction(forceReset = false) {
  await requireAuth();
  await ensureHomePageExistsAndSynced(forceReset);

  // Also ensure Services & BlogPosts have initial records if empty
  const serviceCount = await prisma.service.count();
  if (serviceCount === 0) {
    for (const srv of DEFAULT_SERVICES_SEED) {
      await prisma.service.upsert({
        where: { slug: srv.slug },
        update: {},
        create: srv,
      });
    }
  }

  const blogCount = await prisma.blogPost.count();
  if (blogCount === 0) {
    for (const post of DEFAULT_BLOG_POSTS_SEED) {
      await prisma.blogPost.upsert({
        where: { slug: post.slug },
        update: {},
        create: post,
      });
    }
  }

  revalidateAllPublicAndAdmin();
  return { success: true };
}

export async function updateSectionByTypeAction(
  type: string,
  config: Record<string, any>
) {
  await requireAuth();
  const home = await ensureHomePageExistsAndSynced(false);
  const target = home?.sections.find(
    (s) => s.type.toUpperCase() === type.toUpperCase()
  );
  if (!target) {
    throw new Error(`Section "${type}" not found`);
  }

  await prisma.pageSection.update({
    where: { id: target.id },
    data: { config },
  });

  revalidateAllPublicAndAdmin();
  revalidatePath(`/admin/pages/${home!.id}`);
  return { success: true };
}

export async function upsertTeamMemberAction(data: {
  id?: string;
  name: string;
  role: string;
  bio?: string;
  avatarUrl?: string;
  order?: number;
  isActive: boolean;
}) {
  await requireAuth();

  if (data.id) {
    await prisma.teamMember.update({
      where: { id: data.id },
      data: {
        name: data.name,
        role: data.role,
        bio: data.bio || '',
        avatarUrl: data.avatarUrl || '',
        order: data.order ?? 0,
        isActive: data.isActive,
      },
    });
  } else {
    const count = await prisma.teamMember.count();
    await prisma.teamMember.create({
      data: {
        name: data.name,
        role: data.role,
        bio: data.bio || '',
        avatarUrl: data.avatarUrl || '',
        order: data.order ?? count + 1,
        isActive: data.isActive,
      },
    });
  }

  revalidateAllPublicAndAdmin();
  return { success: true };
}

export async function deleteTeamMemberAction(id: string) {
  await requireAuth();
  await prisma.teamMember.delete({ where: { id } });
  revalidateAllPublicAndAdmin();
  return { success: true };
}

export async function upsertMediaAction(data: {
  title: string;
  url: string;
  folder?: string;
}) {
  await requireAuth();
  await prisma.media.create({
    data: {
      title: data.title,
      url: data.url,
      folder: data.folder || 'uploads',
    },
  });
  revalidatePath('/admin/media');
  return { success: true };
}

export async function deleteMediaAction(id: string) {
  await requireAuth();
  await prisma.media.delete({ where: { id } });
  revalidatePath('/admin/media');
  return { success: true };
}

export async function updateInquiryDetailsAction(
  id: string,
  data: { status: 'PENDING' | 'CONTACTED' | 'RESOLVED'; notes?: string }
) {
  await requireAuth();
  await prisma.contactInquiry.update({
    where: { id },
    data: {
      status: data.status,
      notes: data.notes,
    },
  });
  revalidatePath('/admin/inquiries');
  revalidatePath('/admin/dashboard');
  return { success: true };
}
