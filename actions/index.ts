'use server';

import prisma from '@/lib/prisma';
import { requireAuth, createSession, clearSession, verifyPassword } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

export async function loginAction(formData: FormData): Promise<void> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    redirect('/admin/login?error=missing');
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    redirect('/admin/login?error=invalid');
  }

  const isValid = await verifyPassword(password, user.passwordHash);
  if (!isValid) {
    redirect('/admin/login?error=invalid');
  }

  await createSession(user.id);
  redirect('/admin/dashboard');
}

export async function logoutAction() {
  await clearSession();
  redirect('/admin/login');
}

export async function updateSiteSettingsAction(data: any) {
  await requireAuth();

  await prisma.siteSettings.upsert({
    where: { id: 'default' },
    update: data,
    create: { id: 'default', ...data },
  });

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/contact');
  revalidatePath('/admin/settings');
  return { success: true };
}

export async function submitContactInquiryAction(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  const schema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().optional(),
    subject: z.string().optional(),
    message: z.string().min(5),
  });

  const parsed = schema.parse(data);

  const inquiry = await prisma.contactInquiry.create({
    data: {
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone,
      subject: parsed.subject || 'General Inquiry',
      message: parsed.message,
      status: 'PENDING',
    },
  });

  revalidatePath('/admin/inquiries');
  revalidatePath('/admin/dashboard');
  return { success: true, id: inquiry.id };
}

export async function updateInquiryStatusAction(id: string, status: 'PENDING' | 'CONTACTED' | 'RESOLVED') {
  await requireAuth();

  await prisma.contactInquiry.update({
    where: { id },
    data: { status },
  });

  revalidatePath('/admin/inquiries');
}

export async function deleteInquiryAction(id: string) {
  await requireAuth();

  await prisma.contactInquiry.delete({
    where: { id },
  });

  revalidatePath('/admin/inquiries');
}
