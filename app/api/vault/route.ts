import { NextResponse } from 'next/server';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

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

export async function GET() {
  return NextResponse.json({
    status: 'access_denied',
    message: 'This vault does not open from the outside.',
    transmission: 'You found the door. That is further than most get.',
    instructions: {
      method: 'POST',
      endpoint: '/api/vault',
      'content-type': 'application/json',
      body: {
        key: 'the value your session left behind — encoded, waiting to be read'
      }
    },
    hint: 'Check what was placed in your cookies after your elevation. Decode it. That is your key.'
  });
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  const { success } = await ratelimit.limit(`vault_${ip}`);

  if (!success) {
    return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 });
  }

  try {
    const body = await request.json();
    
    if (body.key === 'unlock-vault-9x') {
      // Double-encoded flag: Plaintext → Hex → Base64
      // Players decode with CyberChef: From Base64 → From Hex
      const ENCODED_PAYLOAD = 'NDUgNTAgNDkgNGMgNGYgNDcgNTUgNDUgMjAgNTMgNTkgNTMgNTQgNDUgNGQgMjAgMmYgMmYgMjAgNDYgNDkgNGUgNDEgNGMgMjAgNTQgNTIgNDEgNGUgNTMgNGQgNDkgNTMgNTMgNDkgNGYgNGUgMjAgMGQgMGEgMGQgMGEgNTkgNmYgNzUgMjAgNzcgNjUgNzIgNjUgMjAgNzQgNmYgNmMgNjQgMjAgNzQgNjggNjkgNzMgMjAgNjQgNmYgNmYgNzIgMjAgNzcgNjEgNzMgMjAgNjMgNmMgNmYgNzMgNjUgNjQgMmUgMGQgMGEgNTkgNmYgNzUgMjAgNzcgNjUgNzIgNjUgMjAgNzQgNmYgNmMgNjQgMjAgNzQgNjggNjkgNzMgMjAgNzMgNzkgNzMgNzQgNjUgNmQgMjAgNzcgNjEgNzMgMjAgNzMgNjUgNjEgNmMgNjUgNjQgMmUgMGQgMGEgNTkgNmYgNzUgMjAgNjYgNmYgNzUgNmUgNjQgMjAgNzQgNjggNjUgMjAgNjMgNzIgNjEgNjMgNmIgNzMgMjAgNjEgNmUgNzkgNzcgNjEgNzkgMmUgMGQgMGEgMGQgMGEgNTQgNjggNjEgNzQgMjAgNjkgNzMgMjAgNjUgNzggNjEgNjMgNzQgNmMgNzkgMjAgNzcgNjggNjEgNzQgMjAgNzcgNjUgMjAgNzcgNjUgNzIgNjUgMjAgNmMgNmYgNmYgNmIgNjkgNmUgNjcgMjAgNjYgNmYgNzIgMmUgMGQgMGEgMGQgMGEgNDYgNGMgNDEgNDcgM2EgMjAgNDUgNzAgNjkgNmMgNmYgNjcgNzUgNjUgN2IgNzkgMzAgNzUgNWYgNjcgMzAgNzQgNWYgNzQgNjggMzMgNWYgNjYgNmMgNjEgNjcgNWYgMzEgNjEgMzIgN2QgMGQgMGEgMGQgMGEgNTkgNmYgNzUgMjAgNjggNjEgNzYgNjUgMjAgNjUgNjEgNzIgNmUgNjUgNjQgMjAgNzcgNjggNjEgNzQgMjAgNzcgNjEgNzMgMjAgNzAgNzIgNmYgNmQgNjkgNzMgNjUgNjQgMmUgMGQgMGEgNTMgNzUgNjIgNmQgNjkgNzQgMjAgNzQgNjggNjUgMjAgNjYgNmMgNjEgNjcgMjAgNzQgNmYgMjAgNjMgNmMgNjEgNjkgNmQgMjAgNzkgNmYgNzUgNzIgMjAgNzAgNzIgNjkgN2EgNjUgM2EgMGQgMGEgMGQgMGEgNWIgMjAgNTMgNTUgNDIgNGQgNDkgNTMgNTMgNDkgNGYgNGUgMjAgNDYgNGYgNTIgNGQgMjAgNWQgM2EgMjAgNjggNzQgNzQgNzAgNzMgM2EgMmYgMmYgNjQgNmYgNjMgNzMgMmUgNjcgNmYgNmYgNjcgNmMgNjUgMmUgNjMgNmYgNmQgMmYgNjYgNmYgNzIgNmQgNzMgMmYgNjQgMmYgNjUgMmYgMzEgNDYgNDEgNDkgNzAgNTEgNGMgNTMgNjUgNmIgMzEgNTIgNzAgNTIgNmYgNjUgMzUgNjIgNjMgNTIgNzUgNGYgNTEgNGUgNjkgNGIgNTEgNDEgNDQgNmYgMzMgNmQgNTkgNDggNjIgNmQgNTggMzAgNTEgNDUgNGYgNmIgMzQgNzEgMzUgNjQgNjMgMmQgNGQgMzMgNWEgNzEgNDUgNjQgNGQgNzcgMmYgNzYgNjkgNjUgNzcgNjYgNmYgNzIgNmQgM2YgNzUgNzMgNzAgM2QgNzMgNjggNjEgNzIgNjkgNmUgNjcgMjYgNmYgNzUgNjkgNjQgM2QgMzEgMzEgMzMgMzcgMzcgMzQgMzQgMzYgMzYgMzQgMzcgMzIgMzggMzAgMzEgMzkgMzcgMzEgMzMgMzUgMzEgMGQgMGEgMGQgMGE=';

      return NextResponse.json({
        status: 'unlocked',
        transmission: 'Vault unsealed. You have reached further than this system intended.',
        message: 'The system does not speak plainly. It never has.',
        hint: 'The response has been encoded for transmission. Strip the outer layer first, then the inner.',
        payload: ENCODED_PAYLOAD,
      });
    }
  } catch (error) {
    // parsing error
  }

  return NextResponse.json({
    status: 'rejected',
    message: 'Incorrect key. The vault remains sealed.',
    transmission: 'Close — but the system does not reward guesses.'
  });
}
