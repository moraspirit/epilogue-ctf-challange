import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth';
import DashboardClient from './DashboardClient';

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;
  
  if (!token) {
    redirect('/portal-x7-admin');
  }

  const payload = await verifyToken(token);
  if (!payload) {
    redirect('/portal-x7-admin');
  }

  if (payload.role === 'admin') {
    redirect('/admin-panel');
  }

  return <DashboardClient />;
}
