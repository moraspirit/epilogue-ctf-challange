import { NextResponse } from 'next/server';
import { signToken } from '@/lib/auth';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Create a fallback in-memory rate limiter for local development without Upstash
const localCache = new Map();
const getRateLimiter = () => {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, '60 s'),
    });
  }
  return {
    limit: async (ip: string) => {
      const now = Date.now();
      const record = localCache.get(ip) || { count: 0, start: now };
      if (now - record.start > 60000) {
        record.count = 1;
        record.start = now;
      } else {
        record.count++;
      }
      localCache.set(ip, record);
      return { success: record.count <= 5 };
    }
  };
};

const ratelimit = getRateLimiter();

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  const { success } = await ratelimit.limit(ip);

  if (!success) {
    return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 });
  }

  const body = await request.json();
  const { username, password } = body;

  if (username === 'ax9vortex' && password === 'Qm7zRk2Lp!') {
    const token = await signToken({ username, role: 'user' });

    const response = NextResponse.json({ success: true });
    response.cookies.set({
      name: 'auth-token',
      value: token,
      httpOnly: false,
      path: '/',
    });

    return response;
  }

  return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
}
