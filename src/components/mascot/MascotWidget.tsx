'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Paperclip,
  Send,
} from 'lucide-react';
import { ArchiveRepair } from '../showcase/ArchiveFields';
import { MascotAvatar } from './MascotAvatar';
import { useIsClient } from '@/lib/hooks/useIsClient';
import {
  getTranslations,
} from '@/lib/i18n';
import {
  useMascotStore,
  type MascotPosition,
} from '@/store/useMascotStore';

const EDGE_MARGIN = 12;
const TOP_SAFE_MARGIN = 76;
const MAGNET_THRESHOLD = 44;

interface ViewportSize {
  w: number;
  h: number;
}

interface DockSize {
  w: number;
  h: number;
}

interface RectBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

function clampPos(
  pos: MascotPosition,
  dock: DockSize,
  vp: ViewportSize
): MascotPosition {
  const maxX = Math.max(EDGE_MARGIN, vp.w - dock.w - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, vp.h - dock.h - EDGE_MARGIN);
  return {
    x: Math.round(Math.max(EDGE_MARGIN, Math.min(maxX, pos.x))),
    y: Math.round(Math.max(EDGE_MARGIN, Math.min(maxY, pos.y))),
  };
}

function magnetizePos(
  pos: MascotPosition,
  dock: DockSize,
  vp: ViewportSize
): MascotPosition {
  const clamped = clampPos(pos, dock, vp);
  const maxX = Math.max(EDGE_MARGIN, vp.w - dock.w - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, vp.h - dock.h - EDGE_MARGIN);

  let x = clamped.x;
  let y = clamped.y;

  if (x <= EDGE_MARGIN + MAGNET_THRESHOLD) {
    x = EDGE_MARGIN;
  } else if (x >= maxX - MAGNET_THRESHOLD) {
    x = maxX;
  }

  if (y <= EDGE_MARGIN + MAGNET_THRESHOLD) {
    y = EDGE_MARGIN;
  } else if (y >= maxY - MAGNET_THRESHOLD) {
    y = maxY;
  }

  return { x, y };
}

function defaultCornerPos(dock: DockSize, vp: ViewportSize): MascotPosition {
  return clampPos(
    { x: vp.w - dock.w - 16, y: vp.h - dock.h - 16 },
    dock,
    vp
  );
}

function boxesOverlap(a: RectBox, b: RectBox, pad = 12): boolean {
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  );
}

function isFormField(el: Element | null): el is HTMLElement {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

export function MascotWidget() {
  const mood = useMascotStore((s) => s.mood);
  const message = useMascotStore((s) => s.message);
  const xp = useMascotStore((s) => s.xp);
  const level = useMascotStore((s) => s.level);
  const isOpen = useMascotStore((s) => s.isOpen);
  const intrusionLevel = useMascotStore((s) => s.intrusionLevel);
  const language = useMascotStore((s) => s.language);
  const storeReducedMotion = useMascotStore((s) => s.reducedMotion);
  const storePosition = useMascotStore((s) => s.position);
  const isPositionLocked = useMascotStore((s) => s.isPositionLocked);
  const proactivePromptActive = useMascotStore((s) => s.proactivePromptActive);
  const ecoErrors = useMascotStore((s) => s.ecoErrors);
  const lastInvalidEcoField = useMascotStore((s) => s.lastInvalidEcoField);
  const aiMode = useMascotStore((s) => s.aiMode);
  const isAiThinking = useMascotStore((s) => s.isAiThinking);

  const triggerEvent = useMascotStore((s) => s.triggerEvent);
  const setOpen = useMascotStore((s) => s.setOpen);
  const setPosition = useMascotStore((s) => s.setPosition);
  const hydrateRemoteDialogues = useMascotStore(
    (s) => s.hydrateRemoteDialogues
  );
  const checkAiAvailability = useMascotStore((s) => s.checkAiAvailability);
  const askLumiAi = useMascotStore((s) => s.askLumiAi);

  const isClient = useIsClient();
  const osReduceMotion = useReducedMotion();
  const reduceMotion = Boolean(osReduceMotion || storeReducedMotion);

  const chatInput = useRef<HTMLInputElement>(null);
  const dockButton = useRef<HTMLButtonElement>(null);
  const focusChatOnOpen = useRef(false);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          event.key.toLowerCase() !== 'l' || event.repeat || event.isComposing) return;
      event.preventDefault();
      const state = useMascotStore.getState();
      if (state.isOpen && state.intrusionLevel !== 'muted') {
        state.setOpen(false);
        dockButton.current?.focus();
      } else {
        focusChatOnOpen.current = true;
        if (state.intrusionLevel === 'muted') state.setIntrusionLevel(state.lastActiveIntrusionLevel);
        state.setOpen(true);
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  useEffect(() => {
    if (isOpen && focusChatOnOpen.current && chatInput.current) {
      focusChatOnOpen.current = false;
      chatInput.current.focus();
    }
  }, [isOpen, intrusionLevel]);

  const widgetRef = useRef<HTMLElement | null>(null);
  const [expressionsVisible, setExpressionsVisible] = useState(false);
  useEffect(() => {
    const gallery = document.getElementById('lumi-expressions');
    if (!gallery) return;
    const observer = new IntersectionObserver(([entry]) => setExpressionsVisible(entry.isIntersecting));
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  const dockRef = useRef<HTMLDivElement | null>(null);
  const prevXp = useRef(xp);
  const prevLevel = useRef(level);
  const xpReady = useRef(false);
  const seenMessage = useRef(message);
  const suppressNextClickRef = useRef(false);

  const [typedState, setTypedState] = useState<{
    message: string;
    length: number;
  }>({
    message: '',
    length: 0,
  });
  const [aiInput, setAiInput] = useState('');
  const [unread, setUnread] = useState(false);
  const [xpToast, setXpToast] = useState<{ amount: number; id: number } | null>(
    null
  );
  const [levelBurst, setLevelBurst] = useState<number | null>(null);

  const [viewport, setViewport] = useState<ViewportSize>(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1280, h: 800 }
  );
  const [dockSize, setDockSize] = useState<DockSize>({ w: 140, h: 56 });
  const [dragPos, setDragPos] = useState<MascotPosition | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [autoDodgePos, setAutoDodgePos] = useState<MascotPosition | null>(null);

  useEffect(() => {
    void hydrateRemoteDialogues();
    void checkAiAvailability();
  }, [hydrateRemoteDialogues, checkAiAvailability]);

  useEffect(() => {
    const syncBaseline = () => {
      const state = useMascotStore.getState();
      prevXp.current = state.xp;
      prevLevel.current = state.level;
      seenMessage.current = state.message;
      xpReady.current = true;
    };

    if (useMascotStore.persist.hasHydrated()) {
      syncBaseline();
      return;
    }

    return useMascotStore.persist.onFinishHydration(syncBaseline);
  }, []);

  // Measure viewport & dock dimensions so clamping/adaptive bubble stay exact
  useEffect(() => {
    if (!isClient) return;

    const updateSizes = () => {
      const nextVp = { w: window.innerWidth, h: window.innerHeight };
      setViewport((prev) =>
        prev.w === nextVp.w && prev.h === nextVp.h ? prev : nextVp
      );

      if (dockRef.current) {
        const rect = dockRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const w = Math.ceil(rect.width);
          const h = Math.ceil(rect.height);
          setDockSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
        }
      }
    };

    updateSizes();
    window.addEventListener('resize', updateSizes);
    const ro =
      typeof ResizeObserver !== 'undefined' && dockRef.current
        ? new ResizeObserver(updateSizes)
        : null;
    if (ro && dockRef.current) {
      ro.observe(dockRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateSizes);
      ro?.disconnect();
    };
  }, [isClient, language, level, intrusionLevel, isPositionLocked]);

  useEffect(() => {
    if (!xpReady.current) return;

    const delta = xp - prevXp.current;
    prevXp.current = xp;
    if (delta > 0) {
      const id = Date.now();
      const showTimer = window.setTimeout(() => {
        setXpToast({ amount: delta, id });
      }, 0);
      const hideTimer = window.setTimeout(() => {
        setXpToast((current) => (current?.id === id ? null : current));
      }, 1400);
      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
      };
    }
  }, [xp]);

  useEffect(() => {
    if (!xpReady.current) return;
    if (level > prevLevel.current) {
      const showTimer = window.setTimeout(() => setLevelBurst(level), 0);
      const hideTimer = window.setTimeout(() => setLevelBurst(null), 2600);
      prevLevel.current = level;
      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
      };
    }
    prevLevel.current = level;
  }, [level]);

  useEffect(() => {
    return useMascotStore.subscribe((state, prev) => {
      if (!xpReady.current) return;
      if (state.isOpen) {
        seenMessage.current = state.message;
        setUnread(false);
      } else if (
        state.message !== prev.message &&
        state.message !== seenMessage.current
      ) {
        setUnread(true);
      }
    });
  }, []);

  const activeMessage = proactivePromptActive
    ? getTranslations(language).lumi.proactiveCheckIn
    : message;

  useEffect(() => {
    if (!activeMessage || reduceMotion) return;

    let cursor = 0;
    const timer = setInterval(() => {
      cursor += 1;
      setTypedState({ message: activeMessage, length: cursor });
      if (cursor >= activeMessage.length) {
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [activeMessage, reduceMotion]);

  const displayedLength = reduceMotion
    ? activeMessage.length
    : typedState.message === activeMessage
      ? typedState.length
      : 0;
  const displayedText = activeMessage.slice(0, displayedLength);
  const isTyping = activeMessage.length > 0 && displayedLength < activeMessage.length;

  const completeTyping = () => {
    if (!isTyping) return;
    setTypedState({ message: activeMessage, length: activeMessage.length });
  };

  // Escape & outside pointer close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (widgetRef.current?.contains(document.activeElement)) dockButton.current?.focus();
        setOpen(false);
      }
    };

    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutsidePointerDown, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutsidePointerDown, true);
    };
  }, [isOpen, setOpen]);

  const basePosition = storePosition
    ? clampPos(storePosition, dockSize, viewport)
    : defaultCornerPos(dockSize, viewport);

  // Contextual auto-dodge: move to an opposite free corner when overlapping focused inputs or footer
  const evaluateDodge = useCallback(() => {
    if (!isClient || isPositionLocked || isDragging) {
      setAutoDodgePos(null);
      return;
    }

    const baseRect: RectBox = {
      left: basePosition.x,
      top: basePosition.y,
      right: basePosition.x + dockSize.w,
      bottom: basePosition.y + dockSize.h,
    };

    const panelW = Math.min(360, viewport.w - 24);
    const spaceAbove = basePosition.y - EDGE_MARGIN;
    const spaceBelow = viewport.h - (basePosition.y + dockSize.h) - EDGE_MARGIN;
    const opensAbove = spaceAbove >= 260 || spaceAbove >= spaceBelow;
    const estPanelH = isOpen ? Math.min(340, Math.max(200, (opensAbove ? spaceAbove : spaceBelow) - 10)) : 0;
    const alignRight = basePosition.x + dockSize.w / 2 >= viewport.w / 2;
    const panelScreenLeft = Math.max(
      EDGE_MARGIN,
      Math.min(
        viewport.w - panelW - EDGE_MARGIN,
        alignRight ? basePosition.x + dockSize.w - panelW : basePosition.x
      )
    );

    const occupiedBaseRect: RectBox = isOpen
      ? {
          left: Math.min(baseRect.left, panelScreenLeft),
          right: Math.max(baseRect.right, panelScreenLeft + panelW),
          top: opensAbove ? Math.max(EDGE_MARGIN, baseRect.top - estPanelH - 8) : baseRect.top,
          bottom: opensAbove ? baseRect.bottom : Math.min(viewport.h - EDGE_MARGIN, baseRect.bottom + estPanelH + 8),
        }
      : baseRect;

    const corners: MascotPosition[] = [
      clampPos({ x: 16, y: TOP_SAFE_MARGIN }, dockSize, viewport),
      clampPos({ x: viewport.w - dockSize.w - 16, y: TOP_SAFE_MARGIN }, dockSize, viewport),
      clampPos({ x: 16, y: viewport.h - dockSize.h - 16 }, dockSize, viewport),
      clampPos({ x: viewport.w - dockSize.w - 16, y: viewport.h - dockSize.h - 16 }, dockSize, viewport),
    ];

    const activeEl = document.activeElement;
    const invalidFieldId =
      lastInvalidEcoField === 'projectName' || ecoErrors.projectName
        ? 'eco-project-name'
        : lastInvalidEcoField === 'email' || ecoErrors.email
          ? 'eco-contact-email'
          : lastInvalidEcoField === 'goal' || ecoErrors.goal
            ? 'eco-sobriety-goal'
            : lastInvalidEcoField ? 'eco-' + lastInvalidEcoField : null;
    const errorEl = invalidFieldId ? document.getElementById(invalidFieldId) : null;
    const obstacleEl =
      isFormField(activeEl) &&
      (!widgetRef.current || !widgetRef.current.contains(activeEl))
        ? activeEl
        : errorEl;

    if (obstacleEl) {
      const r = obstacleEl.getBoundingClientRect();
      const parentForm = obstacleEl.closest('form');
      const formRect = parentForm ? parentForm.getBoundingClientRect() : null;
      const targetBox: RectBox = {
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
      };
      const formBox: RectBox | null = formRect
        ? {
            left: formRect.left,
            top: formRect.top,
            right: formRect.right,
            bottom: formRect.bottom,
          }
        : null;
      if (
        boxesOverlap(occupiedBaseRect, targetBox, 16) ||
        (formBox && boxesOverlap(occupiedBaseRect, formBox, 8))
      ) {
        const targetCx = (r.left + r.right) / 2;
        const targetCy = (r.top + r.bottom) / 2;
        let bestCorner = corners[0];
        let bestScore = -Infinity;

        for (const c of corners) {
          const cBox: RectBox = {
            left: c.x,
            top: c.y,
            right: c.x + dockSize.w,
            bottom: c.y + dockSize.h,
          };
          const freeFromInput = !boxesOverlap(cBox, targetBox, 16);
          const freeFromForm = formBox ? !boxesOverlap(cBox, formBox, 8) : true;
          const dist = Math.hypot(
            c.x + dockSize.w / 2 - targetCx,
            c.y + dockSize.h / 2 - targetCy
          );
          const score =
            (freeFromInput ? 10000 : 0) + (freeFromForm ? 2000 : 0) + dist;
          if (score > bestScore) {
            bestScore = score;
            bestCorner = c;
          }
        }

        setAutoDodgePos((prev) =>
          prev && prev.x === bestCorner.x && prev.y === bestCorner.y
            ? prev
            : bestCorner
        );
        return;
      }
    }

    const footerEl = document.getElementById('a-propos');
    if (footerEl) {
      const fr = footerEl.getBoundingClientRect();
      const footerVisible = fr.top < viewport.h - 48;
      if (
        footerVisible &&
        baseRect.bottom > fr.top - 12 &&
        baseRect.top < fr.bottom
      ) {
        const isOnRight = basePosition.x + dockSize.w / 2 >= viewport.w / 2;
        const targetCorner = clampPos(
          {
            x: isOnRight ? 16 : viewport.w - dockSize.w - 16,
            y: TOP_SAFE_MARGIN,
          },
          dockSize,
          viewport
        );
        setAutoDodgePos((prev) =>
          prev && prev.x === targetCorner.x && prev.y === targetCorner.y
            ? prev
            : targetCorner
        );
        return;
      }
    }

    setAutoDodgePos(null);
  }, [
    isClient,
    isPositionLocked,
    isDragging,
    basePosition.x,
    basePosition.y,
    dockSize,
    viewport,
    isOpen,
    ecoErrors,
    lastInvalidEcoField,
  ]);

  useEffect(() => {
    if (!isClient) return;

    let rafId = 0;
    const scheduleEval = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        evaluateDodge();
      });
    };

    scheduleEval();
    document.addEventListener('focusin', scheduleEval);
    document.addEventListener('focusout', scheduleEval);
    window.addEventListener('scroll', scheduleEval, { passive: true });
    window.addEventListener('resize', scheduleEval);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('focusin', scheduleEval);
      document.removeEventListener('focusout', scheduleEval);
      window.removeEventListener('scroll', scheduleEval);
      window.removeEventListener('resize', scheduleEval);
    };
  }, [isClient, evaluateDodge]);

  const effectivePosition =
    dragPos ?? (!isPositionLocked && autoDodgePos ? autoDodgePos : basePosition);
  const isDodged = Boolean(
    !dragPos && !isPositionLocked && autoDodgePos
  );

  const startPointerDrag = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const startX = e.clientX;
    const startY = e.clientY;
    const origin = effectivePosition;
    let moved = false;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        setIsDragging(true);
        setAutoDodgePos(null);
      }
      if (moved) {
        const clamped = clampPos(
          { x: origin.x + dx, y: origin.y + dy },
          dockSize,
          viewport
        );
        setDragPos(clamped);
      }
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      if (moved) {
        suppressNextClickRef.current = true;
        window.setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 120);

        const dx = upEvent.clientX - startX;
        const dy = upEvent.clientY - startY;
        const snapped = magnetizePos(
          { x: origin.x + dx, y: origin.y + dy },
          dockSize,
          viewport
        );
        setPosition(snapped);
        setDragPos(null);
      }
      setIsDragging(false);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  const handleArrowMove = (e: ReactKeyboardEvent<HTMLElement>) => {
    const step = e.shiftKey ? 48 : 24;
    let dx = 0;
    let dy = 0;
    if (e.key === 'ArrowLeft') dx = -step;
    else if (e.key === 'ArrowRight') dx = step;
    else if (e.key === 'ArrowUp') dy = -step;
    else if (e.key === 'ArrowDown') dy = step;
    else return;

    e.preventDefault();
    const next = clampPos(
      { x: effectivePosition.x + dx, y: effectivePosition.y + dy },
      dockSize,
      viewport
    );
    setAutoDodgePos(null);
    setPosition(next);
  };

  if (!isClient || intrusionLevel === 'muted') {
    return null;
  }

  const t = getTranslations(language);
  const isClippy = intrusionLevel === 'clippy';

  // Adaptive bubble placement based on current viewport coordinates
  const spaceAbove = effectivePosition.y - EDGE_MARGIN;
  const spaceBelow =
    viewport.h - (effectivePosition.y + dockSize.h) - EDGE_MARGIN;
  const openAbove = spaceAbove >= 260 || spaceAbove >= spaceBelow;
  const panelMaxHeight = Math.max(
    220,
    Math.min(540, (openAbove ? spaceAbove : spaceBelow) - 10)
  );
  const panelWidth = Math.min(360, viewport.w - EDGE_MARGIN * 2);
  const dockCenterX = effectivePosition.x + dockSize.w / 2;
  const alignRight = dockCenterX >= viewport.w / 2;
  const desiredPanelLeft = alignRight
    ? effectivePosition.x + dockSize.w - panelWidth
    : effectivePosition.x;
  const clampedPanelScreenLeft = Math.max(
    EDGE_MARGIN,
    Math.min(viewport.w - panelWidth - EDGE_MARGIN, desiredPanelLeft)
  );
  const panelLeftOffset = clampedPanelScreenLeft - effectivePosition.x;

  const handleDockClick = () => {
    if (suppressNextClickRef.current) return;
    if (!isOpen) {
      setOpen(true);
      triggerEvent('mascot_clicked');
      return;
    }
    setOpen(false);
  };

  const positionTransition =
    isDragging || reduceMotion
      ? undefined
      : 'left 240ms cubic-bezier(0.22, 1, 0.36, 1), top 240ms cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <aside
      id="lumi-widget"
      data-compact={expressionsVisible && !isOpen || undefined}
      ref={widgetRef}
      dir="ltr"
      lang={language}
      aria-label={t.widget.asideAria}
      style={{
        left: effectivePosition.x,
        top: effectivePosition.y,
        transition: positionTransition,
      }}
      className="fixed z-30 select-none"
    >
      <AnimatePresence>
        {levelBurst !== null && (
          <motion.p
            key={`level-${levelBurst}`}
            dir={t.dir}
            style={{ left: alignRight ? undefined : 0, right: alignRight ? 0 : undefined }}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className={`pointer-events-none absolute whitespace-nowrap rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-200 shadow-[0_10px_30px_-12px_rgba(251,191,36,0.8)] ${
              openAbove ? '-top-9' : 'top-full mt-2'
            }`}
          >
            {t.widget.levelUnlocked(levelBurst)}
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="lumi-panel"
            key="mascot-panel"
            dir={t.dir}
            lang={language}
            role="dialog"
            aria-modal="false"
            aria-labelledby="lumi-panel-title"
            style={{
              left: panelLeftOffset,
              width: panelWidth,
              maxHeight: panelMaxHeight,
            }}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: openAbove ? 14 : -14, scale: 0.95 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: openAbove ? 10 : -10, scale: 0.96 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.22,
              ease: 'easeOut',
            }}
            className={`absolute overflow-y-auto rounded-2xl border bg-slate-950/95 p-3 text-slate-100 shadow-2xl shadow-black/80 backdrop-blur-xl ${
              openAbove ? 'bottom-full mb-2' : 'top-full mt-2'
            } ${
              isClippy
                ? 'border-amber-400/60 ring-1 ring-amber-300/30'
                : proactivePromptActive
                  ? 'border-cyan-300/80 ring-2 ring-cyan-400/35'
                  : 'border-slate-700/80'
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button tabIndex={0}
                  type="button"
                  onClick={(event) => {
                    if (event.detail === 0) useMascotStore.getState().togglePositionLock();
                  }}
                  aria-pressed={isPositionLocked}
                  aria-describedby="lumi-drag-instructions"
                  onPointerDown={startPointerDrag}
                  onKeyDown={handleArrowMove}
                  aria-label={t.widget.dragHandleAria}
                  title={t.widget.dragHint}
                  className="inline-flex h-7 w-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 active:cursor-grabbing"
                >
                  <span aria-hidden="true">⋮⋮</span>
                </button>
                <span id="lumi-drag-instructions" className="sr-only">{t.widget.dragHint} · {t.widget.lockPositionLabel}</span>
                <span id="lumi-panel-title" className="whitespace-nowrap rounded-full border border-[#D4A359]/40 px-2 py-1 text-xs text-emerald-200">
                  {aiMode === 'connected' ? t.widget.ai.modeConnected : t.widget.ai.modeLocal}
                </span>
              </div>
              <button tabIndex={0} type="button" onClick={() => { setOpen(false); dockButton.current?.focus(); }} aria-label={t.widget.collapseAria} className="size-8 shrink-0 rounded-lg text-lg hover:bg-white/10">✕</button>
            </div>


            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {t.moods[mood].label} · {activeMessage}
              {isDodged ? ` ${t.widget.dodgedStatus}` : ''}
            </div>

              <>
                <span className="mb-1 inline-block rounded-full border border-[#D4A359]/45 px-2 text-xs text-[#D4A359]">{t.moods[mood].label}</span>
                <button tabIndex={0}
                  type="button"
                  onClick={completeTyping}
                  className="relative mb-2 min-h-12 w-full cursor-pointer rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-2 text-start text-sm leading-snug text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-label={
                    isTyping
                      ? t.widget.completeTypingAria
                      : t.widget.messageAria
                  }
                >
                  {isAiThinking ? (
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-violet-200">
                      <span
                        className={`inline-flex gap-1 ${
                          reduceMotion ? '' : 'animate-pulse motion-reduce:animate-none'
                        }`}
                        aria-hidden="true"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      </span>
                      <span>{t.widget.ai.thinkingLabel}</span>
                    </span>
                  ) : (
                    <span>
                      {displayedText}
                      {isTyping && (
                        <span
                          className={`ms-0.5 inline-block h-3.5 w-1.5 bg-cyan-300 align-middle ${
                            reduceMotion ? '' : 'animate-pulse motion-reduce:animate-none'
                          }`}
                        />
                      )}
                    </span>
                  )}
                </button>

                {Object.keys(ecoErrors).length > 0 && <ArchiveRepair language={language} />}
                <form
                  onSubmit={(e: FormEvent) => {
                    e.preventDefault();
                    const q = aiInput.trim();
                    if (!q || isAiThinking) return;
                    setAiInput('');
                    void askLumiAi(q);
                  }}
                  className="mb-2 space-y-1.5"
                >
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      ref={chatInput}
                      aria-label={t.widget.ai.questionPlaceholder}
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      placeholder={t.widget.ai.questionPlaceholder}
                      readOnly={isAiThinking}
                      className="min-h-9 min-w-0 flex-1 rounded-xl border border-slate-700/80 bg-slate-900/90 px-2.5 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:opacity-60"
                    />
                    <button tabIndex={0}
                      type="submit"
                      onPointerDown={(e) => e.stopPropagation()}
                      disabled={!aiInput.trim() || isAiThinking}
                      aria-label={t.widget.ai.sendAria}
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/15 text-cyan-200 transition hover:bg-cyan-400/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Send className="pointer-events-none h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>

              </>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={dockRef} className="relative">
        <AnimatePresence>
          {xpToast && (
            <motion.span
              key={xpToast.id}
              transition={reduceMotion ? { duration: 0 } : undefined}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: openAbove ? -6 : 6 }}
              exit={{ opacity: 0, y: openAbove ? -16 : 16 }}
              className={`pointer-events-none absolute right-2 z-10 rounded-full border border-cyan-300/40 bg-slate-950/90 px-2 py-0.5 text-[11px] font-black text-cyan-200 shadow-[0_8px_24px_-10px_rgba(34,211,238,0.9)] ${
                openAbove ? '-top-3' : 'top-full mt-1'
              }`}
            >
              +{xpToast.amount} XP
            </motion.span>
          )}
        </AnimatePresence>

        <div
          onPointerDown={startPointerDrag}
          className={`glass-panel flex touch-none items-center gap-1 rounded-full py-0.5 pr-1.5 pl-0.5 sm:gap-1.5 sm:py-1 sm:pr-2 sm:pl-1 ${
            isDragging
              ? 'cursor-grabbing ring-2 ring-cyan-300/60'
              : proactivePromptActive
                ? `cursor-grab ring-2 ring-cyan-300/80 ${reduceMotion ? '' : 'animate-pulse motion-reduce:animate-none'}`
                : 'cursor-grab'
          } ${isClippy ? 'border-amber-400/50' : ''}`}
        >
          <button tabIndex={0}
            type="button"
            onKeyDown={handleArrowMove}
            onClick={handleDockClick}
            aria-expanded={isOpen}
            ref={dockButton}
            aria-keyshortcuts="Alt+L"
            aria-controls="lumi-panel"
            aria-label={
              isOpen
                ? `${t.widget.dockCollapseAria} — ${t.widget.dragHint}`
                : `${t.widget.dockOpenAria(level, unread)} — ${t.widget.dragHint}`
            }
            className="flex cursor-pointer items-center gap-1.5 rounded-full pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:gap-2"
          >
            <MascotAvatar
              mood={mood}
              size={52}
              interactive={false}
              className="pointer-events-none !h-10 !w-10 sm:!h-[52px] sm:!w-[52px]"
            />
            <span className="dock-caption inline-flex items-center gap-1 text-xs font-semibold tracking-tight text-white">
              {isClippy && (
                <Paperclip className="pointer-events-none h-3 w-3 text-amber-300" aria-hidden="true" />
              )}
              {t.lumi.name}
            </span>
            <span className="dock-caption rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-200">
              {t.header.levelShort(level)}
            </span>
            {unread && !isOpen && (
              <span
                className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]"
                aria-hidden="true"
              />
            )}
          </button>


        </div>
      </div>
    </aside>
  );
}
