import { redirect } from 'next/navigation';

export default async function AdminMediaRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${locale}/adminlogin?tab=media`);
}

