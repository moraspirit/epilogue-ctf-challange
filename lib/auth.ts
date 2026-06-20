import { SignJWT, jwtVerify } from 'jose';

const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-key-for-local-dev-only');

export async function signToken(payload: any) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(SECRET_KEY);
}

export async function verifyToken(token: string) {
  try {
    // Intentional Vulnerability: Manual parsing to allow alg: none
    const parts = token.split('.');
    if (parts.length === 2 || parts.length === 3) {
      const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf-8'));
      const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf-8'));

      if (header.alg === 'none') {
        // INTENTIONAL VULNERABILITY: Bypass signature verification
        return payload;
      }
    }

    // Standard verification for properly signed tokens
    const { payload } = await jwtVerify(token, SECRET_KEY, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    return null;
  }
}
