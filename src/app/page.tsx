import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

async function HomeRedirect() {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  if (session.role === 'admin') {
    redirect('/super-admin');
  }
  redirect(session.role === 'teacher' ? '/overview' : '/dashboard');
  return null;
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070b14]" />}>
      <HomeRedirect />
    </Suspense>
  );
}