import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'online',
    uptime: '99.8%',
    nodes: {
      alpha: 'operational',
      beta: 'operational',
      gamma: 'operational'
    },
    note: 'Protected resources are available at /api/vault for sessions with verified clearance. Consult your session cookies for access parameters.'
  });
}
