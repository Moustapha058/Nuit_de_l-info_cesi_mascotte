'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUp,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  Globe,
  Landmark,
  Leaf,
  Lightbulb,
  Menu,
  MessageCircle,
  Moon,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { ArchiveFields } from './ArchiveFields';
import { LumiControls } from './LumiControls';
import { MascotAvatar } from '@/components/mascot/MascotAvatar';
import { useIsClient } from '@/lib/hooks/useIsClient';
import {
  LANGUAGES,
  getTranslations,
  type ExhibitionType,
  type Language,
  type MuseumRoomId,
  type TimelineEraId,
  type TranslationSchema,
} from '@/lib/i18n';
import { playMascotSound } from '@/lib/sound';
import {
  XP_PER_LEVEL,
  useMascotStore,
  type MascotMood,
  type QuizQuestionItem,
} from '@/store/useMascotStore';

const MOOD_ACCENTS: readonly { mood: MascotMood; accent: string }[] = [
  { mood: 'idle', accent: 'text-cyan-200' },
  { mood: 'happy', accent: 'text-emerald-200' },
  { mood: 'thinking', accent: 'text-violet-200' },
  { mood: 'alert', accent: 'text-orange-200' },
  { mood: 'celebrating', accent: 'text-yellow-200' },
  { mood: 'sleeping', accent: 'text-slate-300' },
];

function rankFor(
  score: number,
  total: number,
  ranks: TranslationSchema['challenge']['ranks']
): { title: string; detail: string } {
  if (score >= total) {
    return ranks.perfect;
  }
  if (score >= Math.max(1, total - 1)) {
    return ranks.high;
  }
  if (score >= 2) {
    return ranks.mid;
  }
  return ranks.starter;
}

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A359] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1116]';

export function MascotShowcase() {
  const selectExpression = useMascotStore((s) => s.selectExpression);
  const mood = useMascotStore((s) => s.mood);
  const message = useMascotStore((s) => s.message);
  const contextSection = useMascotStore((s) => s.contextSection);
  const xp = useMascotStore((s) => s.xp);
  const level = useMascotStore((s) => s.level);
  const interactionCount = useMascotStore((s) => s.interactionCount);
  const soundEnabled = useMascotStore((s) => s.soundEnabled);
  const intrusionLevel = useMascotStore((s) => s.intrusionLevel);
  const storeLanguage = useMascotStore((s) => s.language);
  const storeReducedMotion = useMascotStore((s) => s.reducedMotion);
  const quizQuestions = useMascotStore((s) => s.quizQuestions);
  const dbConnected = useMascotStore((s) => s.dbConnected);
  const answers = useMascotStore((s) => s.challengeAnswers);
  const quizCursor = useMascotStore((s) => s.challengeCursor);
  const quizPhase = useMascotStore((s) => s.challengePhase);
  const bonusClaimed = useMascotStore((s) => s.challengeBonusClaimed);
  const ecoSubmitted = useMascotStore((s) => s.ecoSubmitted);
  const ecoSubmissions = useMascotStore((s) => s.ecoSubmissions);
  const visitedSections = useMascotStore((s) => s.visitedSections);
  const visitedExhibits = useMascotStore((s) => s.visitedExhibits);
  const activeExhibitionFilter = useMascotStore((s) => s.activeExhibitionFilter);
  const activeRoomId = useMascotStore((s) => s.activeRoomId);
  const activeTimelineEra = useMascotStore((s) => s.activeTimelineEra);
  const visitedTimelineEras = useMascotStore((s) => s.visitedTimelineEras);

  const setContextSection = useMascotStore((s) => s.setContextSection);
  const setLanguage = useMascotStore((s) => s.setLanguage);
  const triggerEvent = useMascotStore((s) => s.triggerEvent);
  const addXp = useMascotStore((s) => s.addXp);
  const setOpen = useMascotStore((s) => s.setOpen);
  const resetProgress = useMascotStore((s) => s.resetProgress);
  const selectChallengeOption = useMascotStore((s) => s.selectChallengeOption);
  const advanceChallenge = useMascotStore((s) => s.advanceChallenge);
  const claimChallengeBonus = useMascotStore((s) => s.claimChallengeBonus);
  const resetChallenge = useMascotStore((s) => s.resetChallenge);
  const submitEcoForm = useMascotStore((s) => s.submitEcoForm);
  const resetEcoForm = useMascotStore((s) => s.resetEcoForm);
  const setExhibitionFilter = useMascotStore((s) => s.setExhibitionFilter);
  const setActiveRoomId = useMascotStore((s) => s.setActiveRoomId);
  const inspectExhibit = useMascotStore((s) => s.inspectExhibit);
  const selectTimelineEra = useMascotStore((s) => s.selectTimelineEra);

  const mounted = useIsClient();
  const activeLanguage: Language = mounted ? storeLanguage : 'fr';
  const t = getTranslations(activeLanguage);
  const osReduceMotion = useReducedMotion();
  const reduceMotion = Boolean(osReduceMotion || (mounted && storeReducedMotion));
  const [explainedExhibit, setExplainedExhibit] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const next = scrollable <= 0 ? 0 : (window.scrollY / scrollable) * 100;
      setReadProgress(Math.min(100, Math.max(0, next)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const elements = ['hero', 'timeline', 'salles', 'challenge', 'eco-form', 'a-propos']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting && (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio)) {
            bestEntry = entry;
          }
        }
        if (bestEntry?.target?.id) {
          setContextSection(bestEntry.target.id === 'salles' ? 'moods' : bestEntry.target.id, true);
        }
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [setContextSection]);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.lang = activeLanguage;
    document.documentElement.dir = t.dir;
    document.title = t.meta.title;
  }, [mounted, activeLanguage, t.dir, t.meta.title]);

  const isAudioMuted = !soundEnabled || intrusionLevel === 'muted';

  const localizedQuizQuestions: QuizQuestionItem[] = quizQuestions.map((q, idx) => {
    if (activeLanguage === 'fr') return q;
    const translated =
      t.challenge.questions.find((item) => item.orderIndex === q.orderIndex) ??
      t.challenge.questions[idx];
    if (!translated) return q;
    return {
      ...q,
      category: translated.category,
      question: translated.question,
      options: translated.options,
      correctIndex: translated.correctIndex,
      explanation: translated.explanation,
    };
  });

  const handleSelectChallengeOption = (q: QuizQuestionItem, idx: number) => {
    selectChallengeOption(q, idx);
  };

  const navLinks = [
    { id: 'hero', href: '#hero', label: t.header.nav.hero },
    { id: 'timeline', href: '#timeline', label: t.header.nav.timeline },
    { id: 'moods', href: '#salles', label: t.header.nav.moods },
    { id: 'challenge', href: '#challenge', label: t.header.nav.challenge },
    { id: 'a-propos', href: '#a-propos', label: t.header.nav.about },
  ] as const;

  const totalQuestions = localizedQuizQuestions.length;
  const correctCount = localizedQuizQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const activeQuestion =
    localizedQuizQuestions[quizCursor] ?? localizedQuizQuestions[0];
  const selected = answers[activeQuestion.id];
  const questionAnswered = selected !== undefined;
  const questionCorrect = selected === activeQuestion.correctIndex;
  const rank = rankFor(correctCount, totalQuestions, t.challenge.ranks);

  const handleClaimChallengeBonus = () => {
    claimChallengeBonus();
  };

  const handleResetChallenge = () => {
    resetChallenge();
  };

  const renderLanguageSwitcher = (variant: 'header' | 'mobile') => (
    <div
      role="group"
      aria-label={t.header.languageLabel}
      dir="ltr"
      className={
        variant === 'header'
          ? 'hidden items-center gap-0.5 rounded-full border border-white/10 bg-slate-950/80 p-0.5 sm:inline-flex'
          : 'inline-flex w-full items-center gap-1 rounded-xl border border-white/10 bg-slate-950/80 p-1'
      }
    >
      {variant === 'header' && (
        <Globe className="ms-1.5 me-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
      )}
      {LANGUAGES.map((langOption) => {
        const active = activeLanguage === langOption.code;
        return (
          <button tabIndex={0}
            key={langOption.code}
            type="button"
            onClick={() => {
              setLanguage(langOption.code);
              if (variant === 'mobile') {
                setMobileMenuOpen(false);
              }
            }}
            aria-pressed={active}
            aria-label={`${langOption.nativeName} (${langOption.shortLabel})`}
            className={`transition ${focusRing} ${
              variant === 'header'
                ? 'rounded-full px-2 py-1 font-mono text-[11px] font-bold'
                : 'flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold'
            } ${
              active
                ? 'border border-cyan-300/45 bg-gradient-to-r from-cyan-400/20 to-emerald-400/20 text-cyan-200 shadow-[0_0_14px_-4px_rgba(34,211,238,0.65)]'
                : 'border border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100'
            }`}
          >
            {variant === 'mobile' && (
              <span className="text-[11px] font-medium">{langOption.nativeName}</span>
            )}
            <span className="font-mono text-[11px] font-bold">{langOption.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );

  const displayedXp = mounted ? xp : 0;
  const displayedLevel = mounted ? level : 1;
  const displayedInteractions = mounted ? interactionCount : 0;
  const levelProgress = Math.round(((displayedXp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100);
  const displayedVisitedSections = mounted ? visitedSections.length : 1;
  const displayedVisitedExhibitsCount = mounted ? visitedExhibits.length : 0;
  const displayedVisitedErasCount = mounted ? visitedTimelineEras.length : 1;
  const displayedCorrectChallenge = mounted ? correctCount : 0;
  const displayedEcoSubmitted = mounted ? Boolean(ecoSubmitted) : false;
  const temporalMemoryPercent = Math.min(
    100,
    Math.max(
      18,
      16 +
        Math.min(6, displayedVisitedSections) * 5 +
        Math.min(4, displayedVisitedErasCount) * 4 +
        Math.min(12, displayedVisitedExhibitsCount) * 2 +
        displayedCorrectChallenge * 3 +
        (displayedEcoSubmitted ? 10 : 0)
    )
  );
  const currentRoomId: 'all' | MuseumRoomId = mounted ? activeRoomId : 'all';
  const currentExhibitionFilter: 'all' | ExhibitionType = mounted
    ? activeExhibitionFilter
    : 'all';
  const currentVisitedExhibits = mounted ? visitedExhibits : [];
  const currentTimelineEra: TimelineEraId = mounted ? activeTimelineEra : '2006-2015';
  const currentVisitedEras = mounted ? visitedTimelineEras : ['2006-2015'];
  const currentEcoSubmissions = mounted ? ecoSubmissions : [];
  const activeEraItem =
    t.timeline.eras.find((era) => era.id === currentTimelineEra) ?? t.timeline.eras[0];
  const panoramic = currentRoomId === 'all' && currentExhibitionFilter === 'all';
  const filteredExhibits = t.moodLab.exhibits.filter((ex) => {
    const matchRoom = currentRoomId === 'all' || ex.roomId === currentRoomId;
    const matchType =
      currentExhibitionFilter === 'all' ||
      ex.exhibitionType === currentExhibitionFilter;
    return matchRoom && matchType;
  });
  const enter = reduceMotion ? { opacity: 1, y: 0 } : undefined;

  return (
    <div dir={t.dir} lang={activeLanguage} className="relative min-h-screen overflow-x-clip">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 800"
        fill="none"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.065]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="museum-chrono-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" stroke="#38BDF8" strokeWidth="0.6" strokeOpacity="0.45" />
          </pattern>
        </defs>
        <rect width="1200" height="800" fill="url(#museum-chrono-grid)" />
        <g stroke="#D4A359" strokeWidth="0.9">
          <circle cx="960" cy="180" r="220" strokeDasharray="4 6" />
          <circle cx="960" cy="180" r="165" />
          <circle cx="960" cy="180" r="110" strokeDasharray="2 5" />
          <line x1="720" y1="180" x2="1200" y2="180" strokeOpacity="0.55" />
          <line x1="960" y1="-40" x2="960" y2="420" strokeOpacity="0.55" />
          <circle cx="180" cy="640" r="150" strokeDasharray="3 6" />
          <circle cx="180" cy="640" r="95" />
        </g>
      </svg>

      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-[#D4A359]/15"
        role="progressbar"
        aria-label={t.header.readingProgressAria}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(readProgress)}
      >
        <div
          className="h-full bg-gradient-to-r from-[#D4A359] via-[#38BDF8] to-[#34D399] shadow-[0_0_12px_rgba(212,163,89,0.6)]"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#D4A359]/20 bg-[#0E1116]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4A359]/40 bg-gradient-to-br from-[#D4A359] to-[#38BDF8] text-[#0E1116] shadow-[0_10px_28px_-12px_rgba(212,163,89,0.85)]">
              <Moon className="h-4 w-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="font-serif-editorial truncate text-sm font-bold tracking-tight text-[#F4EFE6]">
                {t.header.brandTitlePrefix}{' '}
                <span className="font-mono text-[#D4A359]">{t.header.brandTitleYear}</span>
              </p>
              <p className="truncate text-[11px] text-slate-400">{t.header.brandSubtitle}</p>
            </div>
          </div>

          <nav aria-label={t.header.navAriaLabel} className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {navLinks.map((link) => {
              const active = contextSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={active ? 'true' : undefined}
                  className={`relative rounded-lg px-2 py-2 text-xs transition lg:px-3 lg:text-sm ${focusRing} ${
                    active ? 'text-cyan-200' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-cyan-300"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {renderLanguageSwitcher('header')}
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium sm:inline-flex md:hidden lg:inline-flex ${
                dbConnected
                  ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                  : 'border-amber-300/30 bg-amber-300/10 text-amber-200'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dbConnected ? 'bg-emerald-300' : 'bg-amber-300'
                }`}
              />
              {dbConnected ? t.header.dbConnected : t.header.dbDemo}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-cyan-100">
              <Zap className="h-3.5 w-3.5 text-amber-300" />
              {t.header.levelShort(displayedLevel)}
            </span>
            <button tabIndex={0}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? t.header.closeMenu : t.header.openMenu}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-slate-950/70 text-slate-100 md:hidden ${focusRing}`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label={t.header.mobileNavAriaLabel}
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-[#D4A359]/20 bg-[#0E1116]/95 md:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
                {navLinks.map((link) => {
                  const active = contextSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      aria-current={active ? 'true' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-11 items-center rounded-xl px-3 py-2.5 text-sm font-medium ${focusRing} ${
                        active ? 'bg-cyan-400/10 text-cyan-200' : 'text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <div className="mt-1 space-y-2 border-t border-white/10 pt-2.5 sm:hidden">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Globe className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    <span>{t.header.languageLabel}</span>
                  </div>
                  {renderLanguageSwitcher('mobile')}
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                        dbConnected
                          ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                          : 'border-amber-300/30 bg-amber-300/10 text-amber-200'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          dbConnected ? 'bg-emerald-300' : 'bg-amber-300'
                        }`}
                      />
                      {dbConnected ? t.header.dbConnected : t.header.dbDemo}
                    </span>
                  </div>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
        <LumiControls language={activeLanguage} />
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pt-8 pb-16 sm:gap-24 sm:px-6 sm:pt-16 sm:pb-24 lg:gap-28 lg:pt-20">
        <section id="hero" className="scroll-mt-24 flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
          <motion.div
            initial={enter ?? { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
            className="min-w-0 space-y-5 sm:space-y-6 lg:flex-[1.2]"
          >
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#D4A359]/35 bg-[#D4A359]/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#F3D299]">
              <Landmark className="h-3.5 w-3.5 shrink-0 text-[#D4A359]" aria-hidden="true" />
              <span className="truncate">{t.hero.eyebrow}</span>
            </p>
            <h1 className="font-serif-editorial text-3xl leading-[1.08] font-bold tracking-tight text-balance text-[#F4EFE6] sm:text-5xl lg:text-6xl">
              {t.hero.titleBefore}
              <span className="bg-gradient-to-r from-[#F3D299] via-[#D4A359] to-[#38BDF8] bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
              {t.hero.titleAfter}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.hero.subtitle}
            </p>
            <blockquote className="heritage-plaque max-w-2xl rounded-2xl px-4 py-3 text-xs leading-relaxed text-[#F4EFE6]/90 sm:text-sm">
              <p className="font-serif-editorial flex items-start gap-2.5 italic">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A359]" aria-hidden="true" />
                <span>{t.hero.narrativeQuote}</span>
              </p>
              <p className="mt-2 flex items-center gap-2 font-mono text-[11px] text-[#38BDF8]">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4A359]" aria-hidden="true" />
                <span>{t.hero.temporalPromptStory}</span>
              </p>
            </blockquote>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {t.hero.keyFigures.map((fig) => (
                <div
                  key={fig.value}
                  className="heritage-plaque rounded-2xl px-3.5 py-3"
                >
                  <p dir="ltr" className="font-mono text-lg font-extrabold text-[#D4A359]">
                    {fig.value}
                  </p>
                  <p className="text-xs font-bold text-[#F4EFE6]">{fig.label}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{fig.detail}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <button tabIndex={0}
                type="button"
                onClick={() => triggerEvent('mascot_wakeup')}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4A359] to-[#38BDF8] px-5 py-3 text-sm font-bold text-[#0E1116] shadow-[0_16px_40px_-18px_rgba(212,163,89,0.85)] sm:w-auto ${focusRing}`}
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                {t.hero.wakeUpButton}
              </button>
              <a
                href="#challenge"
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#D4A359]/35 bg-[#161B24]/80 px-5 py-3 text-sm font-semibold text-[#F4EFE6] hover:border-[#38BDF8]/60 sm:w-auto ${focusRing}`}
              >
                <Trophy className="h-4 w-4 shrink-0 text-[#D4A359]" />
                {t.hero.challengeButton}
              </a>
              <button tabIndex={0}
                type="button"
                onClick={resetProgress}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-3 text-xs font-medium text-slate-300 hover:border-[#D4A359]/35 hover:text-white sm:w-auto ${focusRing}`}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                {t.hero.resetXpButton}
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4 sm:gap-3">
              {[
                { label: t.hero.stats.mood, value: t.moods[mood].label, tone: 'text-cyan-200', ltr: false },
                { label: t.hero.stats.section, value: `#${contextSection}`, tone: 'text-violet-200', ltr: true },
                { label: t.hero.stats.totalXp, value: `${displayedXp}`, tone: 'text-amber-200', ltr: true },
                { label: t.hero.stats.interactions, value: `${displayedInteractions}`, tone: 'text-emerald-200', ltr: true },
              ].map((stat) => (
                <div key={stat.label} className="glass-panel-quiet min-w-0 rounded-2xl px-3 py-3">
                  <dt className="truncate text-[11px] tracking-wider text-slate-400 uppercase">{stat.label}</dt>
                  <dd
                    dir={stat.ltr ? 'ltr' : undefined}
                    className={`mt-1 truncate font-mono text-sm font-bold ${stat.tone}`}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={enter ?? { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.05 }}
            className="glass-panel flex w-full min-w-0 flex-col items-center rounded-3xl px-4 py-6 sm:px-6 sm:py-8 lg:flex-[0.8]"
          >
            <p className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-center text-xs text-slate-300">
              <Activity className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              <span>{t.hero.liveScenePill}</span>
            </p>
            <MascotAvatar
              mood={mood}
              size={188}
              onClick={() => triggerEvent('mascot_clicked')}
              className="!h-40 !w-40 sm:!h-[188px] sm:!w-[188px]"
            />
            <div className="mt-5 w-full space-y-2 sm:mt-6">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold">{t.hero.levelLabel(displayedLevel)}</span>
                <span dir="ltr" className="font-mono text-cyan-200">{levelProgress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-800" aria-hidden="true">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-300 to-amber-300"
                  animate={{ width: `${levelProgress}%` }}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }}
                />
              </div>

              <div className="mt-3 rounded-2xl border border-cyan-300/20 bg-slate-950/60 p-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-100">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                    <span>{t.hero.temporalMemoryLabel}</span>
                  </span>
                  <span dir="ltr" className="font-mono font-bold text-emerald-200">
                    {temporalMemoryPercent}%
                  </span>
                </div>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800"
                  role="progressbar"
                  aria-label={t.hero.temporalMemoryLabel}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={temporalMemoryPercent}
                >
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-amber-300 via-cyan-300 to-emerald-300"
                    animate={{ width: `${temporalMemoryPercent}%` }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 110, damping: 22 }
                    }
                  />
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                  {t.hero.temporalMemoryHint}
                </p>
              </div>

              <p className="pt-1 text-center text-xs leading-relaxed text-slate-400">
                {t.hero.sceneHint}
              </p>
            </div>
          </motion.div>
        </section>

        <section id="timeline" className="relative z-10 scroll-mt-24 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4A359] uppercase">
              {t.timeline.eyebrow}
            </p>
            <h2 className="font-serif-editorial text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl">
              {t.timeline.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.timeline.subtitle}
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-4 sm:p-7">
            <div
              dir="ltr"
              className="mb-5 hidden items-center justify-between gap-2 rounded-2xl border border-[#D4A359]/20 bg-[#0E1116]/75 px-5 py-3 sm:flex"
            >
              {t.timeline.stepNodes.map((node, idx) => (
                <div key={node} className="flex flex-1 items-center last:flex-none">
                  <span className="rounded-full border border-[#D4A359]/45 bg-[#161B24] px-3 py-1 font-mono text-xs font-bold text-[#F3D299]">
                    {node}
                  </span>
                  {idx < t.timeline.stepNodes.length - 1 && (
                    <span className="mx-2 h-px flex-1 bg-gradient-to-r from-[#D4A359]/60 to-[#38BDF8]/50" />
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {t.timeline.eras.map((era) => {
                const isActive = currentTimelineEra === era.id;
                const isSaved = currentVisitedEras.includes(era.id);
                return (
                  <button tabIndex={0}
                    key={era.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectTimelineEra(era.id, era.lumiNote)}
                    className={`flex min-h-11 flex-col justify-between rounded-2xl border p-3.5 text-start transition ${focusRing} ${
                      isActive
                        ? 'border-[#D4A359] bg-[#D4A359]/12 shadow-[0_14px_34px_-22px_rgba(212,163,89,0.85)]'
                        : 'glass-panel-quiet hover:border-[#38BDF8]/40'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span dir="ltr" className="font-mono text-xs font-bold text-[#38BDF8]">
                        {era.period}
                      </span>
                      {isSaved && (
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-[#34D399]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="font-serif-editorial mt-1.5 text-sm font-bold text-[#F4EFE6]">
                      {era.title}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#D4A359]">{era.badge}</p>
                  </button>
                );
              })}
            </div>

            {activeEraItem && (
              <div className="heritage-plaque mt-5 rounded-2xl p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4A359]/20 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#D4A359]/40 bg-[#D4A359]/15 px-3 py-0.5 font-mono text-[11px] font-bold text-[#F3D299]">
                      {t.timeline.eraPrefix} · {activeEraItem.period}
                    </span>
                    <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-0.5 text-[11px] font-semibold text-[#7DD3FC]">
                      {activeEraItem.badge}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#34D399]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.timeline.savedBadge}</span>
                  </span>
                </div>

                <h3 className="font-serif-editorial mt-4 text-xl font-bold text-[#F4EFE6] sm:text-2xl">
                  {activeEraItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeEraItem.summary}
                </p>

                <div className="mt-4 space-y-2">
                  <p className="font-mono text-[11px] font-bold tracking-wider text-[#D4A359] uppercase">
                    {t.timeline.highlightsHeading}
                  </p>
                  <ul className="grid grid-cols-1 gap-2 md:grid-cols-3">
                    {activeEraItem.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-white/10 bg-[#0E1116]/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4A359]/25 pt-4">
                  <p className="max-w-2xl text-xs leading-relaxed text-slate-300 italic">
                    <span className="me-1.5 font-mono text-[11px] font-bold text-[#38BDF8] not-italic uppercase">
                      {t.lumi.name}
                    </span>
                    {activeEraItem.lumiNote}
                  </p>
                  <button tabIndex={0}
                    type="button"
                    onClick={() => selectTimelineEra(activeEraItem.id, activeEraItem.lumiNote)}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-2 text-xs font-semibold text-[#BAE6FD] hover:bg-[#38BDF8]/20 ${focusRing}`}
                  >
                    <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.timeline.listenButton}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="salles" className="relative z-10 scroll-mt-24 space-y-6 sm:space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4A359] uppercase">{t.moodLab.eyebrow}</p>
            <h2 className="font-serif-editorial text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl">{t.moodLab.title}</h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.moodLab.subtitle}
            </p>
            <button tabIndex={0}
              type="button"
              onClick={() => triggerEvent('night_owl_easter_egg')}
              className={`inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-[#D4A359]/40 bg-[#D4A359]/12 px-3.5 py-2 text-xs font-semibold text-[#F3D299] hover:bg-[#D4A359]/20 sm:w-auto ${focusRing}`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D4A359]" />
              {t.moodLab.easterEggButton}
            </button>
          </div>

          <div
            aria-live="polite"
            className="glass-panel-quiet rounded-2xl px-4 py-3 text-sm leading-relaxed break-words text-slate-200"
          >
            <span className="me-2 font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
              {t.lumi.name}
            </span>
            {message}
          </div>

          <div className="space-y-4">
            <button tabIndex={0}
              type="button"
              aria-pressed={panoramic}
              aria-controls="museum-exhibits"
              onClick={() => setActiveRoomId('all')}
              className={`museum-selector flex min-h-12 w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border px-4 py-2.5 text-start backdrop-blur-md transition-all duration-300 hover:border-[#D4A359] sm:rounded-full sm:px-6 ${focusRing}`}
            >
              <Compass aria-hidden="true" className="size-5 shrink-0 text-[#D4A359]" />
              <span className="flex flex-1 flex-wrap items-baseline gap-x-3">
                <span className="font-serif-editorial text-lg text-[#F4EFE6]">{t.moodLab.roomAllLabel}</span>
                <bdi dir="ltr" className="font-mono text-xs text-slate-300">2006–2046</bdi>
              </span>
              <span className="flex items-center gap-3 border-s border-[#D4A359]/40 ps-3 font-mono text-xs text-[#F3D299]">
                {t.moodLab.exhibitCount(t.moodLab.exhibits.length)}
                {panoramic ? <CheckCircle2 aria-hidden="true" className="size-4 text-[#34D399]" /> :
                  <span aria-hidden="true" className="size-4 rounded-full border border-slate-400" />}
              </span>
            </button>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              {t.moodLab.rooms.map((room) => {
                const isSelected = currentRoomId === room.id;
                const Icon = { 'salle-1': Lightbulb, 'salle-2': BookOpen, 'salle-3': Leaf, 'salle-4': Sparkles }[room.id];
                const count = t.moodLab.exhibits.filter(ex => ex.roomId === room.id).length;
                return (
                  <button tabIndex={0}
                    key={room.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveRoomId(room.id)}
                    aria-controls="museum-exhibits"
                    className={`museum-selector group flex min-w-0 flex-col gap-3 rounded-xl border p-5 text-start backdrop-blur-md transition-all duration-300 hover:border-[#D4A359] ${focusRing}`}
                  >
                    <span className="flex w-full items-center justify-between border-b border-[#D4A359]/30 pb-3 text-[#D4A359]">
                      <span className="font-mono text-xs tracking-widest">{room.code}</span>
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="font-serif-editorial text-xl leading-tight text-[#F4EFE6]">{room.title}</span>
                    <span className="text-sm leading-relaxed text-slate-300">{room.origin}</span>
                    <span className="mt-auto pt-2 font-mono text-xs text-[#8DDCFA]">{t.moodLab.exhibitCount(count)}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Filter className="h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>{t.moodLab.filterLabel}</span>
              </span>
              {(['all', 'permanent', 'ephemeral', 'curiosity'] as const).map((filterKey) => {
                const isSelected = currentExhibitionFilter === filterKey;
                return (
                  <button tabIndex={0}
                    key={filterKey}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setExhibitionFilter(filterKey)}
                    className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${focusRing} ${
                      isSelected
                        ? 'border-cyan-300/70 bg-cyan-400/20 text-cyan-100'
                        : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {t.moodLab.filters[filterKey]}
                  </button>
                );
              })}
            </div>

            <div id="museum-exhibits" className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {filteredExhibits.map((ex) => {
                const room = t.moodLab.rooms.find((r) => r.id === ex.roomId);
                const isSaved = currentVisitedExhibits.includes(ex.id);
                const badgeStyle =
                  ex.exhibitionType === 'ephemeral'
                    ? 'border-[#D4A359]/50 bg-[#D4A359]/15 text-[#F3D299]'
                    : ex.exhibitionType === 'curiosity'
                    ? 'border-[#38BDF8]/45 bg-[#38BDF8]/12 text-[#BAE6FD]'
                    : 'border-[#34D399]/45 bg-[#34D399]/12 text-[#A7F3D0]';
                return (
                  <article
                    key={ex.id}
                    className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 backdrop-blur-md transition-all duration-300 sm:p-6 ${
                      isSaved
                        ? 'heritage-plaque border-[#38BDF8]/55 shadow-[0_18px_40px_-24px_rgba(56,189,248,0.65)]'
                        : 'heritage-plaque border-[#D4A359]/40 hover:border-[#D4A359]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4A359]/20 pb-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <bdi dir="ltr" className="font-mono text-xs tracking-wide text-[#E6BD80]">
                            {ex.inventoryCode} · {ex.year}
                          </bdi>
                          {Number(ex.year) > 2026 && <span className="text-xs text-[#8DDCFA]">
                            {{ fr: 'Projection', en: 'Projection', ar: 'تصوّر مستقبلي' }[activeLanguage]}
                          </span>}
                          {room && (
                            <span className="rounded-full border border-white/10 bg-[#0E1116]/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-300 uppercase">
                              {room.code}
                            </span>
                          )}
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${badgeStyle}`}
                        >
                          {t.moodLab.exhibitionBadges[ex.exhibitionType]}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-serif-editorial text-lg font-bold leading-snug text-[#F4EFE6]">
                          {ex.title}
                        </h3>
                        <p className="mt-1 text-[11px] font-medium text-[#D4A359]">
                          <span className="text-slate-400">{t.moodLab.cartelLabels.origin} : </span>
                          {ex.origin}
                        </p>
                      </div>

                      <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                        {ex.summary}
                      </p>

                      <div className="rounded-xl border border-[#34D399]/25 bg-[#0E1116]/70 px-3 py-2 text-xs leading-relaxed text-slate-200">
                        <span className="font-mono text-[10px] font-bold tracking-wider text-[#34D399] uppercase">
                          {t.moodLab.cartelLabels.impact} ·{' '}
                        </span>
                        <span>{ex.impact}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D4A359]/25 pt-4">
                      <button tabIndex={0}
                        type="button"
                        onClick={() => {
                          playMascotSound('pop', isAudioMuted);
                          if (!isAudioMuted && 'speechSynthesis' in window) {
                            window.speechSynthesis.cancel();
                            const narration = new SpeechSynthesisUtterance(ex.lumiStory);
                            narration.lang = activeLanguage;
                            window.speechSynthesis.speak(narration);
                          }
                          setExplainedExhibit(ex.id);
                          inspectExhibit(ex.id, ex.lumiStory, ex.mood);
                        }}
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-3.5 py-1.5 text-xs font-semibold text-[#BAE6FD] transition hover:border-[#38BDF8]/70 hover:bg-[#38BDF8]/20 ${focusRing}`}
                      >
                        <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                        <span>{t.moodLab.listenLumiButton}</span>
                      </button>

                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                          isSaved ? 'text-[#34D399]' : 'text-[#D4A359]'
                        }`}
                      >
                        {isSaved ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>
                          {isSaved ? t.moodLab.savedExhibitBadge : t.moodLab.exploreExhibitBadge}
                        </span>
                        <span dir="ltr" className="font-mono text-[10px] text-slate-400">
                          · +10 XP
                        </span>
                      </span>
                    </div>
                    <div aria-live="polite" aria-atomic="true">
                      {explainedExhibit === ex.id && <p className="border-s-2 border-[#38BDF8] ps-3 text-sm text-slate-100">
                        <strong>{t.lumi.name}</strong> · {ex.lumiStory}
                      </p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {t.moodLab.expressionsTitle}
            </h3>
            <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
              {t.moodLab.expressionsSubtitle}
            </p>
          </div>

          <div id="lumi-expressions" className="expression-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {MOOD_ACCENTS.map((item) => {
              const info = t.moods[item.mood];
              const isActive = mood === item.mood;
              return (
                <button tabIndex={0}
                  key={item.mood}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    playMascotSound('pop', isAudioMuted);
                    selectExpression(item.mood, info.sampleMessage);
                    addXp(5, { silentSound: true });
                  }}
                  className={`expression-card flex min-h-11 w-full min-w-0 items-start gap-3 rounded-2xl border p-4 text-start transition sm:p-5 ${focusRing} ${
                    isActive
                      ? 'border-[#D4A359] bg-[#262522] shadow-[0_0_18px_-8px_#D4A359]'
                      : 'border-[#D4A359]/35 bg-[#161B24]/95 hover:border-[#D4A359]/75'
                  }`}
                >
                  <MascotAvatar
                    mood={item.mood}
                    size={72}
                    interactive={false}
                    className="shrink-0 !h-14 !w-14 sm:!h-[72px] sm:!w-[72px]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-sm font-bold ${item.accent}`}>{info.label}</span>
                      {isActive ? (
                        <span className="shrink-0 rounded-full bg-cyan-300/15 px-2 py-0.5 text-[10px] font-bold tracking-wide text-cyan-100 uppercase">
                          {t.moodLab.activeBadge}
                        </span>
                      ) : (
                        <span dir="ltr" className="shrink-0 font-mono text-[10px] text-slate-400">
                          {t.moodLab.xpBadge}
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-300">{info.description}</span>
                    <span className="mt-2 block text-[11px] leading-relaxed text-slate-400 italic">
                      {t.moodLab.quote(info.sampleMessage)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

        </section>

        <section id="challenge" className="relative z-10 scroll-mt-24 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4A359] uppercase">{t.challenge.eyebrow}</p>
            <h2 className="font-serif-editorial text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl">{t.challenge.title}</h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.challenge.subtitle}
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-4 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p dir="ltr" className="font-mono text-sm font-semibold text-cyan-100">
                {quizPhase === 'recap' ? `${totalQuestions}/${totalQuestions}` : `${quizCursor + 1}/${totalQuestions}`}
              </p>
              <p className="text-xs text-slate-400">
                {t.challenge.scoreStatus(correctCount)}
              </p>
            </div>
            <div
              className="mb-6 h-1 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-label={t.challenge.progressAria}
              aria-valuemin={1}
              aria-valuemax={totalQuestions}
              aria-valuenow={quizPhase === 'recap' ? totalQuestions : quizCursor + 1}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 via-violet-300 to-cyan-300"
                style={{ width: `${((quizPhase === 'recap' ? totalQuestions : quizCursor + 1) / totalQuestions) * 100}%` }}
              />
            </div>

            {quizPhase === 'recap' ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-9 w-9 shrink-0 text-amber-300" />
                  <div>
                    <h3 className="text-xl font-bold text-white">{rank.title}</h3>
                    <p className="mt-1 text-sm text-slate-300">
                      {correctCount}/{totalQuestions} · {rank.detail}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {localizedQuizQuestions.map((q, index) => {
                    const ok = answers[q.id] === q.correctIndex;
                    return (
                      <li key={q.id} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                        {ok ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        )}
                        <span>
                          {t.challenge.recapItemPrefix(index + 1)} · {q.explanation}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <button tabIndex={0}
                    type="button"
                    disabled={bonusClaimed}
                    onClick={handleClaimChallengeBonus}
                    className={`min-h-11 w-full rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${focusRing}`}
                  >
                    {bonusClaimed ? t.challenge.bonusClaimed : t.challenge.claimBonus}
                  </button>
                  <button tabIndex={0}
                    type="button"
                    onClick={handleResetChallenge}
                    className={`inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-cyan-300/40 px-4 py-2.5 text-sm font-semibold text-cyan-100 sm:w-auto ${focusRing}`}
                  >
                    <RotateCcw className="h-4 w-4" />
                    {t.challenge.replay}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="mb-2 text-[11px] font-semibold tracking-wide text-violet-200 uppercase">
                  {t.challenge.questionHeader(quizCursor + 1, activeQuestion.category)}
                </p>
                <h3 className="mb-4 text-base leading-relaxed font-semibold text-white sm:text-lg">
                  {activeQuestion.question}
                </h3>
                <div className="flex flex-col gap-2" role="group" aria-label={t.challenge.answersAria}>
                  {activeQuestion.options.map((opt, idx) => {
                    const isRight = idx === activeQuestion.correctIndex;
                    const isPick = selected === idx;
                    let tone = 'border-white/10 bg-slate-950/50 text-slate-100 hover:border-cyan-300/40';
                    if (questionAnswered && isRight) {
                      tone = 'border-emerald-400/70 bg-emerald-400/10 text-emerald-100';
                    } else if (questionAnswered && isPick) {
                      tone = 'border-amber-300/70 bg-amber-300/10 text-amber-100';
                    } else if (questionAnswered) {
                      tone = 'border-white/5 text-slate-500';
                    }
                    return (
                      <button tabIndex={0}
                        key={`${activeQuestion.id}-${idx}`}
                        type="button"
                        disabled={questionAnswered}
                        onClick={() => handleSelectChallengeOption(activeQuestion, idx)}
                        className={`min-h-11 w-full rounded-xl border px-3.5 py-3 text-start text-sm transition disabled:cursor-default ${tone} ${focusRing}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {questionAnswered && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2 rounded-xl border px-3 py-3 text-sm leading-relaxed ${
                      questionCorrect
                        ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-100'
                        : 'border-amber-300/30 bg-amber-300/10 text-amber-100'
                    }`}
                  >
                    {questionCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <p>{activeQuestion.explanation}</p>
                  </div>
                )}

                {questionAnswered && (
                  <button tabIndex={0}
                    type="button"
                    onClick={advanceChallenge}
                    className={`mt-4 min-h-11 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 sm:w-auto ${focusRing}`}
                  >
                    {quizCursor >= totalQuestions - 1 ? t.challenge.seeRecap : t.challenge.nextQuestion}
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        <section id="eco-form" className="relative z-10 scroll-mt-24 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs tracking-[0.22em] text-[#34D399] uppercase">
              {t.ecoForm.eyebrow}
            </p>
            <h2 className="font-serif-editorial text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl">
              {t.ecoForm.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.ecoForm.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass-panel rounded-3xl p-4 sm:p-7 lg:col-span-7">
            {ecoSubmitted ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-emerald-300" />
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {t.ecoForm.submittedTitle}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {t.ecoForm.submittedSubtitle}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:grid-cols-3">
                  <div className="min-w-0">
                    <dt className="text-[11px] tracking-wider text-slate-400 uppercase">
                      {t.ecoForm.projectLabel}
                    </dt>
                    <dd className="mt-1 truncate text-sm font-semibold text-cyan-200">
                      {ecoSubmitted.projectName}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] tracking-wider text-slate-400 uppercase">
                      {t.ecoForm.emailLabel}
                    </dt>
                    <dd dir="ltr" className="mt-1 truncate font-mono text-sm text-slate-200">
                      {ecoSubmitted.email}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] tracking-wider text-slate-400 uppercase">
                      {t.ecoForm.goalLabel}
                    </dt>
                    <dd className="mt-1 truncate text-sm font-medium text-emerald-200">
                      {t.ecoForm.goals.find((g) => g.value === ecoSubmitted.goal)?.label ??
                        ecoSubmitted.goal}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  {ecoSubmitted.syncedCloud && (<span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                    <Leaf className="h-3.5 w-3.5 shrink-0" />
                    {t.ecoForm.savedCloudLabel}
                  </span>)}

                  <button tabIndex={0}
                    type="button"
                    onClick={resetEcoForm}
                    className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-cyan-300/40 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/10 ${focusRing}`}
                  >
                    <RotateCcw className="h-4 w-4" />
                    {t.ecoForm.resetForm}
                  </button>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  void submitEcoForm();
                }}
                className="space-y-4"
              >
                <ArchiveFields language={activeLanguage} />
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button tabIndex={0}
                    type="submit"
                    className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#34D399] to-[#38BDF8] px-5 py-3 text-sm font-bold text-[#0E1116] shadow-[0_14px_34px_-16px_rgba(52,211,153,0.85)] sm:w-auto ${focusRing}`}
                  >
                    <Leaf className="h-4 w-4 shrink-0" />
                    {t.ecoForm.submitButton}
                  </button>
                </div>
              </form>
            )}
            </div>

            <aside className="heritage-plaque flex flex-col gap-4 rounded-3xl p-4 sm:p-6 lg:col-span-5">
              <div className="space-y-1 border-b border-[#D4A359]/20 pb-3">
                <h3 className="font-serif-editorial text-lg font-bold text-[#F4EFE6]">
                  {t.ecoForm.galleryTitle}
                </h3>
                <p className="text-xs leading-relaxed text-slate-400">
                  {t.ecoForm.gallerySubtitle}
                </p>
              </div>

              <div className="space-y-3">
                {currentEcoSubmissions.map((entry, idx) => {
                  const goalLabel =
                    t.ecoForm.goals.find((g) => g.value === entry.goal)?.label ?? entry.goal;
                  return (
                    <div
                      key={`visitor-${entry.submittedAt}-${idx}`}
                      className="rounded-2xl border border-[#34D399]/35 bg-[#0E1116]/75 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#34D399]/40 bg-[#34D399]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#A7F3D0]">
                          {t.ecoForm.galleryVisitorBadge}
                        </span>
                        <span dir="ltr" className="font-mono text-[10px] text-slate-400">
                          {entry.year ?? 2026}
                        </span>
                      </div>
                      <p className="font-serif-editorial mt-2 text-sm font-bold text-[#F4EFE6]">
                        {entry.projectName}
                      </p>
                      <p>{entry.curator}</p><p>{entry.description}</p>
                      <p className="mt-1 text-[11px] font-medium text-[#38BDF8]">{goalLabel}</p>
                    </div>
                  );
                })}

                {t.ecoForm.sampleGallery.map((item) => {
                  const goalLabel =
                    t.ecoForm.goals.find((g) => g.value === item.goal)?.label ?? item.goal;
                  return (
                    <div
                      key={item.projectName}
                      className="rounded-2xl border border-[#D4A359]/25 bg-[#0E1116]/70 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#D4A359]/35 bg-[#D4A359]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#F3D299]">
                          {t.ecoForm.galleryCuratorBadge}
                        </span>
                        <span dir="ltr" className="font-mono text-[11px] font-bold text-[#38BDF8]">
                          {item.year}
                        </span>
                      </div>
                      <p className="font-serif-editorial mt-2 text-sm font-bold text-[#F4EFE6]">
                        {item.projectName}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#D4A359]">{goalLabel}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.note}</p>
                      <p className="mt-1.5 text-[11px] text-slate-400">{item.contributor}</p>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer
        id="a-propos"
        className="relative z-10 scroll-mt-24 border-t border-[#D4A359]/20 bg-[#0E1116]/95 backdrop-blur-xl"
      >
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-28 sm:px-6 sm:pt-14 sm:pb-36">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            <div className="min-w-0 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80">
                  <MascotAvatar mood={mood} size={42} interactive={false} />
                </div>
                <p className="text-sm font-bold tracking-tight text-white">
                  {t.footer.brandTitle}
                </p>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-300">
                {t.footer.description}
              </p>
            </div>

            <div className="min-w-0 space-y-3">
              <h2 className="font-mono text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
                {t.footer.quickNavHeading}
              </h2>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <a
                    href="#hero"
                    className={`inline-flex min-h-10 items-center rounded-lg py-1 text-slate-300 transition hover:text-[#F3D299] ${focusRing}`}
                  >
                    {t.footer.quickLinks.hero}
                  </a>
                </li>
                <li>
                  <a
                    href="#timeline"
                    className={`inline-flex min-h-10 items-center rounded-lg py-1 text-slate-300 transition hover:text-[#38BDF8] ${focusRing}`}
                  >
                    {t.footer.quickLinks.timeline}
                  </a>
                </li>
                <li>
                  <a
                    href="#salles"
                    className={`inline-flex min-h-10 items-center rounded-lg py-1 text-slate-300 transition hover:text-[#34D399] ${focusRing}`}
                  >
                    {t.footer.quickLinks.moods}
                  </a>
                </li>
                <li>
                  <a
                    href="#challenge"
                    className={`inline-flex min-h-10 items-center rounded-lg py-1 text-slate-300 transition hover:text-amber-200 ${focusRing}`}
                  >
                    {t.footer.quickLinks.challenge}
                  </a>
                </li>
              </ul>
              <div className="pt-1">
                <button tabIndex={0}
                  type="button"
                  onClick={() => {
                    setOpen(true);
                    triggerEvent('mascot_wakeup');
                  }}
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/35 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-300/70 hover:bg-cyan-400/20 sm:w-auto ${focusRing}`}
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  {t.footer.wakeTalkButton}
                </button>
              </div>
            </div>

            <div className="min-w-0 space-y-4">
              <h2 className="font-mono text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">
                {t.footer.teamHeading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {t.footer.teamNote}
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                {t.footer.teamCredits}
              </p>
              <div>
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  <Leaf className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  <span>{t.footer.ecoBadge}</span>
                </span>
              </div>
              <div>
                <button tabIndex={0}
                  type="button"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: reduceMotion ? 'auto' : 'smooth',
                    })
                  }
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-white sm:w-auto ${focusRing}`}
                >
                  <ArrowUp className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  {t.footer.backToTop}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>{t.footer.copyright}</p>
            <p className="font-medium text-slate-300">{t.footer.tagline}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
