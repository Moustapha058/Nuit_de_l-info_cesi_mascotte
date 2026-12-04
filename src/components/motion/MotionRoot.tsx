'use client';

import { MotionConfig } from 'framer-motion';
import { useEffect, type ReactNode } from 'react';
import { useIsClient } from '@/lib/hooks/useIsClient';
import { useMascotStore } from '@/store/useMascotStore';

const PROACTIVE_INACTIVITY_MS = 30000;
const ACTIVITY_THROTTLE_MS = 250;

/**
 * Applique `prefers-reduced-motion` (système ou réglage manuel Lumi) à toutes les animations
 * et héberge le détecteur d'inactivité global de 30 secondes au niveau racine.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  const isClient = useIsClient();
  const reducedMotion = useMascotStore((s) => s.reducedMotion);
  const syncSystemReducedMotion = useMascotStore(
    (s) => s.syncSystemReducedMotion
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    syncSystemReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => {
      syncSystemReducedMotion(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [syncSystemReducedMotion]);

  useEffect(() => {
    if (!isClient) return;
    document.documentElement.classList.toggle('reduce-motion', reducedMotion);
  }, [isClient, reducedMotion]);

  // Global root-level 30-second inactivity watcher (zero reactive deps so timer never resets unintentionally)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timerId: ReturnType<typeof setTimeout> | null = null;
    let lastActivityAt = Date.now();
    let lastThrottleAt = 0;

    const scheduleCheck = (delayMs: number) => {
      if (timerId !== null) {
        clearTimeout(timerId);
      }
      timerId = setTimeout(() => {
        const elapsed = Date.now() - lastActivityAt;
        if (elapsed < PROACTIVE_INACTIVITY_MS) {
          scheduleCheck(PROACTIVE_INACTIVITY_MS - elapsed);
          return;
        }
        const state = useMascotStore.getState();
        if (state.intrusionLevel !== 'muted') {
          state.triggerProactiveCheckIn();
        }
        lastActivityAt = Date.now();
        scheduleCheck(PROACTIVE_INACTIVITY_MS);
      }, delayMs);
    };

    const handleUserActivity = () => {
      const now = Date.now();
      if (now - lastThrottleAt < ACTIVITY_THROTTLE_MS) return;
      lastThrottleAt = now;
      lastActivityAt = now;
      scheduleCheck(PROACTIVE_INACTIVITY_MS);
    };

    const unsubscribe = useMascotStore.subscribe((state, prev) => {
      if (state.inactivityResetNonce !== prev.inactivityResetNonce) {
        lastActivityAt = Date.now();
        lastThrottleAt = Date.now();
        scheduleCheck(PROACTIVE_INACTIVITY_MS);
      }
    });

    scheduleCheck(PROACTIVE_INACTIVITY_MS);
    window.addEventListener('mousemove', handleUserActivity, { passive: true });
    window.addEventListener('mousedown', handleUserActivity, { passive: true });
    window.addEventListener('keydown', handleUserActivity, { passive: true });
    window.addEventListener('scroll', handleUserActivity, { passive: true });
    window.addEventListener('touchstart', handleUserActivity, { passive: true });

    return () => {
      if (timerId !== null) {
        clearTimeout(timerId);
      }
      unsubscribe();
      window.removeEventListener('mousemove', handleUserActivity);
      window.removeEventListener('mousedown', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
      window.removeEventListener('scroll', handleUserActivity);
      window.removeEventListener('touchstart', handleUserActivity);
    };
  }, []);

  return (
    <MotionConfig reducedMotion={isClient && reducedMotion ? 'always' : 'user'}>
      {children}
    </MotionConfig>
  );
}
