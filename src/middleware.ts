import { NextResponse, type NextRequest } from 'next/server';
import { verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

const STUDENT_PATHS = ['/dashboard', '/syllabus', '/planner', '/kanban', '/notes', '/mistakes', '/results', '/creative', '/history'];
const TEACHER_PATHS = ['/overview', '/subjects', '/assign', '/marking', '/creative-review'];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isStudentRoute = STUDENT_PATHS.some((p) => pathname.startsWith(p));
  const isTeacherRoute = TEACHER_PATHS.some((p) => pathname.startsWith(p));

  if (!isStudentRoute && !isTeacherRoute && pathname !== '/login') {
    return NextResponse.next();
  }

  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (pathname === '/login') {
    if (session) {
      const target = session.role === 'teacher' ? '/overview' : '/dashboard';
      return NextResponse.redirect(new URL(target, req.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (isTeacherRoute && session.role === 'student') {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  if (isStudentRoute && session.role === 'teacher') {
    return NextResponse.redirect(new URL('/overview', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/login',
    '/dashboard/:path*',
    '/syllabus/:path*',
    '/planner/:path*',
    '/kanban/:path*',
    '/notes/:path*',
    '/mistakes/:path*',
    '/results/:path*',
    '/creative/:path*',
    '/history/:path*',
    '/overview/:path*',
    '/subjects/:path*',
    '/assign/:path*',
    '/marking/:path*',
    '/creative-review/:path*',
  ],
};