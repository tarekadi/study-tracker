'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { logActivity, type ActivityActorRole } from '@/lib/activityLogger';

function detectRoleAndCode(pathname: string): {
  actorRole: ActivityActorRole;
  actorCode: string;
} {
  if (pathname.startsWith('/super-admin') || pathname.startsWith('/admin')) {
    return { actorRole: 'admin', actorCode: 'SUPER-ADMIN' };
  }
  if (pathname.startsWith('/teacher')) {
    return { actorRole: 'teacher', actorCode: 'TCH-01' };
  }
  return { actorRole: 'student', actorCode: 'STD-2026-01' };
}

export default function GlobalActivityTracker() {
  const pathname = usePathname();
  const lastPathRef = useRef<string>('');

  // ১. যেকোনো পেজে ভিজিট করলেই অটোমেটিক রেকর্ড হবে
  useEffect(() => {
    if (!pathname || pathname === lastPathRef.current) return;
    lastPathRef.current = pathname;

    const { actorRole, actorCode } = detectRoleAndCode(pathname);
    logActivity({
      actorRole,
      actorCode,
      action: 'পেজ ভিজিট করেছে',
      path: pathname,
    });
  }, [pathname]);

  // ২. অ্যাপের যেকোনো বাটন বা লিংকে ক্লিক করলেই অটোমেটিক রেকর্ড হবে
  useEffect(() => {
    function handleGlobalClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a') as HTMLElement | null;
      if (!interactive) return;

      const label =
        interactive.getAttribute('title') ||
        interactive.textContent?.trim().replace(/\s+/g, ' ').slice(0, 60) ||
        interactive.tagName;

      if (!label) return;

      const currentPath = window.location.pathname;
      const { actorRole, actorCode } = detectRoleAndCode(currentPath);

      logActivity({
        actorRole,
        actorCode,
        action: interactive.tagName === 'A' ? 'লিংকে ক্লিক করেছে' : 'বাটনে ক্লিক করেছে',
        detail: label,
        path: currentPath,
      });
    }

    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, []);

  return null;
}