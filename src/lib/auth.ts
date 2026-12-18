import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'pathshala_session';

function getSecretKey() {
  const secret = process.env.NEXTAUTH_SECRET || 'local-dev-secret-change-in-production-2026';
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  userCode: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('365d') // ১ বছর মেয়াদ — একবার লগইন করলেই দীর্ঘসময় থাকবে
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return {
      userId: String(payload.userId),
      userCode: String(payload.userCode),
      name: String(payload.name),
      role: payload.role as SessionPayload['role'],
    };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}