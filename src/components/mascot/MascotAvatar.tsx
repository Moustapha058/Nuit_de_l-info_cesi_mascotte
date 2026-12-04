'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useIsClient } from '@/lib/hooks/useIsClient';
import { getTranslations } from '@/lib/i18n';
import { useMascotStore, type MascotMood } from '@/store/useMascotStore';

interface MascotAvatarProps {
  mood: MascotMood;
  size?: number;
  onClick?: () => void;
  className?: string;
  interactive?: boolean;
}

const MOOD_PALETTE: Record<
  MascotMood,
  { glow: string; accent: string; ring: string }
> = {
  idle: {
    glow: 'rgba(34, 211, 238, 0.35)',
    accent: '#22d3ee',
    ring: '#06b6d4',
  },
  happy: {
    glow: 'rgba(52, 211, 153, 0.45)',
    accent: '#34d399',
    ring: '#10b981',
  },
  thinking: {
    glow: 'rgba(167, 139, 250, 0.45)',
    accent: '#a78bfa',
    ring: '#8b5cf6',
  },
  alert: {
    glow: 'rgba(251, 146, 60, 0.5)',
    accent: '#fb923c',
    ring: '#f97316',
  },
  celebrating: {
    glow: 'rgba(250, 204, 21, 0.55)',
    accent: '#facc15',
    ring: '#eab308',
  },
  sleeping: {
    glow: 'rgba(148, 163, 184, 0.25)',
    accent: '#94a3b8',
    ring: '#64748b',
  },
};

const SPARKS = [
  { top: '4%', left: '12%', delay: 0 },
  { top: '14%', left: '82%', delay: 0.18 },
  { top: '68%', left: '4%', delay: 0.32 },
  { top: '74%', left: '84%', delay: 0.12 },
  { top: '38%', left: '94%', delay: 0.42 },
];

export function MascotAvatar({
  mood,
  size = 84,
  onClick,
  className = '',
  interactive = true,
}: MascotAvatarProps) {
  const uid = useId();
  const bodyGradId = `lumi-body-${uid}`;
  const bellyGradId = `lumi-belly-${uid}`;
  const visorGradId = `lumi-visor-${uid}`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  const rawPupilX = useMotionValue(0);
  const rawPupilY = useMotionValue(0);
  const pupilX = useSpring(rawPupilX, { stiffness: 140, damping: 18, mass: 0.7 });
  const pupilY = useSpring(rawPupilY, { stiffness: 140, damping: 18, mass: 0.7 });
  const glintX = useSpring(pupilX, { stiffness: 70, damping: 16, mass: 0.85 });
  const glintY = useSpring(pupilY, { stiffness: 70, damping: 16, mass: 0.85 });

  const isClient = useIsClient();
  const storeLanguage = useMascotStore((s) => s.language);
  const storeReducedMotion = useMascotStore((s) => s.reducedMotion);
  const t = getTranslations(isClient ? storeLanguage : 'fr');

  const palette = MOOD_PALETTE[mood];
  const moodLabel = t.moods[mood].avatarLabel;
  const still = Boolean(reduceMotion || (isClient && storeReducedMotion));

  useEffect(() => {
    if (still || mood === 'sleeping' || mood === 'happy') return;

    let resetTimeout: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      setIsBlinking(true);
      resetTimeout = setTimeout(() => setIsBlinking(false), 140);
    }, 3600);

    return () => {
      clearInterval(interval);
      if (resetTimeout) clearTimeout(resetTimeout);
    };
  }, [mood, still]);

  useEffect(() => {
    if (mood === 'sleeping') {
      rawPupilX.set(0);
      rawPupilY.set(1.2);
      return;
    }

    if (mood === 'thinking') {
      rawPupilX.set(2.4);
      rawPupilY.set(-2.6);
      return;
    }

    if (still) {
      rawPupilX.set(0);
      rawPupilY.set(0);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy) || 1;
      const maxOffset = 3.2;
      const scale = Math.min(1, distance / 180);

      rawPupilX.set((dx / distance) * maxOffset * scale);
      rawPupilY.set((dy / distance) * maxOffset * scale);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [mood, rawPupilX, rawPupilY, still]);

  const bodyAnimate = still
    ? { y: 0, x: 0, rotate: 0, scale: 1 }
    : mood === 'celebrating'
      ? { y: [0, -8, 0, -5, 0], rotate: [0, -4, 4, -2, 0], scale: [1, 1.05, 1] }
      : mood === 'alert'
        ? { x: [0, -2.5, 2.5, -2, 2, 0], y: [0, -2, 0] }
        : mood === 'thinking'
          ? { rotate: -5, y: [0, -2.5, 0] }
          : mood === 'sleeping'
            ? { y: [0, 3, 0], scale: [1, 0.975, 1] }
            : mood === 'happy'
              ? { y: [0, -5, 0], scale: [1, 1.03, 1] }
              : { y: [0, -3.5, 0], scale: [1, 1.015, 1] };

  const bodyTransition = still
    ? { duration: 0 }
    : mood === 'celebrating'
      ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' as const }
      : mood === 'alert'
        ? { duration: 0.7, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' as const }
        : {
            duration: mood === 'sleeping' ? 4.4 : 2.8,
            repeat: Infinity,
            ease: 'easeInOut' as const,
          };

  const loop = (duration: number) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <motion.div
      ref={containerRef}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={t.avatar.ariaLabel(moodLabel)}
      onClick={onClick}
      onKeyDown={(e) => {
        if (interactive && onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={interactive && !still ? { scale: 1.06 } : undefined}
      whileTap={interactive && !still ? { scale: 0.94 } : undefined}
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center select-none ${
        interactive
          ? 'cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950'
          : ''
      } ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-full blur-md"
        animate={{
          backgroundColor: palette.glow,
          scale: still ? 1 : isHovered ? 1.16 : mood === 'celebrating' ? [1, 1.22, 1] : [1, 1.08, 1],
          opacity: mood === 'sleeping' ? 0.32 : 0.88,
        }}
        transition={loop(mood === 'sleeping' ? 4.4 : 2.4)}
      />

      <AnimatePresence>
        {mood === 'sleeping' && !still && (
          <motion.div
            key="zzz"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: [0, 1, 0], y: [-2, -18, -28], x: [0, 6, 10] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-1 right-0 text-[11px] font-bold tracking-wider text-slate-300"
          >
            Zzz
          </motion.div>
        )}

        {mood === 'thinking' && (
          <motion.div
            key="thinking-dots"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={still ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -3, 0] }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={loop(1.6)}
            className="pointer-events-none absolute -top-1 right-0 flex items-center rounded-full bg-violet-500/90 px-1.5 py-0.5 text-[10px] font-bold text-white shadow"
          >
            ?
          </motion.div>
        )}

        {mood === 'alert' && (
          <motion.div
            key="alert-badge"
            initial={{ scale: 0 }}
            animate={still ? { scale: 1 } : { scale: [1, 1.16, 1] }}
            exit={{ scale: 0 }}
            transition={loop(0.8)}
            className="pointer-events-none absolute -top-1 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[11px] font-black text-white shadow-lg shadow-orange-500/40"
          >
            !
          </motion.div>
        )}

        {mood === 'celebrating' &&
          SPARKS.map((spark, index) => (
            <motion.span
              key={`spark-${index}`}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={
                still
                  ? { opacity: 0.85, scale: 1 }
                  : { opacity: [0.25, 1, 0.25], scale: [0.7, 1.15, 0.7], y: [0, -6, 0] }
              }
              exit={{ opacity: 0 }}
              transition={{ ...loop(1.35), delay: spark.delay }}
              style={{ top: spark.top, left: spark.left }}
              className="pointer-events-none absolute text-[10px] text-yellow-200"
            >
              ✦
            </motion.span>
          ))}
      </AnimatePresence>

      <motion.svg
        viewBox="0 0 120 120"
        className="pointer-events-none relative z-10 h-full w-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
        animate={bodyAnimate}
        transition={bodyTransition}
      >
        <defs>
          <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id={bellyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id={visorGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <motion.g
          animate={
            still
              ? { rotate: 0 }
              : mood === 'alert'
                ? { rotate: [-10, 10, -10] }
                : isHovered
                  ? { rotate: [-6, 6, -6] }
                  : { rotate: [-2, 2, -2] }
          }
          transition={loop(mood === 'alert' ? 0.38 : isHovered ? 0.9 : 2.6)}
          style={{ originX: '60px', originY: '24px' }}
        >
          <line
            x1="60"
            y1="24"
            x2="60"
            y2="11"
            stroke={palette.accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <motion.circle
            cx="60"
            cy="9"
            r={mood === 'celebrating' ? 5.2 : 4.5}
            fill={palette.accent}
            animate={{
              opacity: mood === 'sleeping' ? 0.28 : still ? 0.9 : [0.55, 1, 0.55],
            }}
            transition={loop(mood === 'sleeping' ? 3.2 : 1.5)}
          />
        </motion.g>

        <motion.path
          d="M 22 64 C 10 66, 10 86, 24 88 Z"
          fill="#1e293b"
          stroke={palette.ring}
          strokeWidth="1.8"
          animate={
            still
              ? { rotate: 0 }
              : mood === 'celebrating'
                ? { rotate: [0, -28, 0] }
                : mood === 'happy'
                  ? { rotate: [0, -12, 0] }
                  : mood === 'sleeping'
                    ? { rotate: 2 }
                    : { rotate: [0, -3, 0] }
          }
          transition={loop(mood === 'sleeping' ? 4.4 : 1.1)}
          style={{ originX: '24px', originY: '68px' }}
        />
        <motion.path
          d="M 98 64 C 110 66, 110 86, 96 88 Z"
          fill="#1e293b"
          stroke={palette.ring}
          strokeWidth="1.8"
          animate={
            still
              ? { rotate: 0 }
              : mood === 'celebrating'
                ? { rotate: [0, 28, 0] }
                : mood === 'happy'
                  ? { rotate: [0, 12, 0] }
                  : mood === 'sleeping'
                    ? { rotate: -2 }
                    : { rotate: [0, 3, 0] }
          }
          transition={loop(mood === 'sleeping' ? 4.4 : 1.1)}
          style={{ originX: '96px', originY: '68px' }}
        />

        <path
          d="M 28 38 L 22 19 L 44 29 Z"
          fill="#1e293b"
          stroke={palette.ring}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M 92 38 L 98 19 L 76 29 Z"
          fill="#1e293b"
          stroke={palette.ring}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <rect
          x="22"
          y="24"
          width="76"
          height="78"
          rx="36"
          fill={`url(#${bodyGradId})`}
          stroke={palette.ring}
          strokeWidth="2.5"
        />

        <ellipse cx="60" cy="83" rx="22" ry="14" fill={`url(#${bellyGradId})`} />
        <motion.circle
          cx="60"
          cy="83"
          r="4.5"
          fill={palette.accent}
          animate={{ opacity: mood === 'sleeping' ? 0.22 : still ? 0.8 : [0.5, 1, 0.5] }}
          transition={loop(mood === 'sleeping' ? 4 : 2)}
        />

        <rect
          x="29"
          y="37"
          width="62"
          height="32"
          rx="16"
          fill={`url(#${visorGradId})`}
          stroke={palette.accent}
          strokeWidth="1.6"
          strokeOpacity="0.65"
        />

        {mood === 'sleeping' ? (
          <g stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" fill="none">
            <path d="M 38 53 Q 45 58 52 53" />
            <path d="M 68 53 Q 75 58 82 53" />
          </g>
        ) : mood === 'happy' ? (
          <g stroke={palette.accent} strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M 38 55 Q 45 46 52 55" />
            <path d="M 68 55 Q 75 46 82 55" />
          </g>
        ) : mood === 'celebrating' ? (
          <g fill={palette.accent}>
            <path d="M45 45 L47 50 L52 52 L47 54 L45 59 L43 54 L38 52 L43 50 Z" />
            <path d="M75 45 L77 50 L82 52 L77 54 L75 59 L73 54 L68 52 L73 50 Z" />
          </g>
        ) : (
          <g>
            <motion.ellipse
              cx="45"
              cy="53"
              rx="8.5"
              ry={isBlinking ? 1 : mood === 'alert' ? 9.5 : 8.5}
              fill="#0f172a"
              stroke={palette.accent}
              strokeWidth="1.6"
            />
            <motion.ellipse
              cx="75"
              cy="53"
              rx="8.5"
              ry={isBlinking ? 1 : mood === 'alert' ? 9.5 : 8.5}
              fill="#0f172a"
              stroke={palette.accent}
              strokeWidth="1.6"
            />

            {!isBlinking && (
              <>
                <motion.circle
                  cx="45"
                  cy="53"
                  r={mood === 'alert' ? 3.4 : 4.4}
                  fill={palette.accent}
                  style={{ x: pupilX, y: pupilY }}
                />
                <motion.circle
                  cx="75"
                  cy="53"
                  r={mood === 'alert' ? 3.4 : 4.4}
                  fill={palette.accent}
                  style={{ x: pupilX, y: pupilY }}
                />
                <motion.circle
                  cx="43.2"
                  cy="50.6"
                  r="1.5"
                  fill="#ffffff"
                  style={{ x: glintX, y: glintY }}
                />
                <motion.circle
                  cx="73.2"
                  cy="50.6"
                  r="1.5"
                  fill="#ffffff"
                  style={{ x: glintX, y: glintY }}
                />
                <motion.circle
                  cx="46.4"
                  cy="54.4"
                  r="0.7"
                  fill="#ffffff"
                  opacity="0.75"
                  style={{ x: glintX, y: glintY }}
                />
                <motion.circle
                  cx="76.4"
                  cy="54.4"
                  r="0.7"
                  fill="#ffffff"
                  opacity="0.75"
                  style={{ x: glintX, y: glintY }}
                />
              </>
            )}
          </g>
        )}

        {mood === 'happy' || mood === 'celebrating' ? (
          <path
            d="M 55 62 L 60 68 L 65 62 Z"
            fill="#fbbf24"
            stroke="#f59e0b"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        ) : mood === 'alert' ? (
          <ellipse cx="60" cy="65" rx="3.5" ry="4" fill="#fb923c" />
        ) : mood === 'sleeping' ? (
          <path d="M 56 64 Q 60 66 64 64" stroke="#f59e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M 56 62 L 60 66 L 64 62 Z" fill="#f59e0b" strokeLinejoin="round" />
        )}

        <path
          d="M 42 101 L 39 107 M 45 101 L 45 108 M 48 101 L 51 107"
          stroke="#f59e0b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 72 101 L 69 107 M 75 101 L 75 108 M 78 101 L 81 107"
          stroke="#f59e0b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </motion.svg>
    </motion.div>
  );
}
