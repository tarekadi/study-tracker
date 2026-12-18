import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

export default async function HomePage() {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  if (session.role === 'admin') {
    redirect('/super-admin');
  }
  redirect(session.role === 'teacher' ? '/overview' : '/dashboard');
}