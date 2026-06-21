import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  let isAdmin = false;
  if (token) {
    const payload = await verifyToken(token);
    if (payload && payload.role === 'admin') {
      isAdmin = true;
    }
  }

  return NextResponse.json({
    status: 'online',
    uptime: '99.8%',
    nodes: {
      alpha: 'operational',
      beta: 'operational',
      gamma: 'operational'
    },
    ...(isAdmin && {
      note: 'Protected resources are available at /api/vault for sessions with verified clearance. Consult your session cookies for access parameters.'
    })
  });
}
