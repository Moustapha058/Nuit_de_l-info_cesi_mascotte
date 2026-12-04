'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, BrainCircuit, HelpCircle, Sparkles, Trophy, Wrench, Zap } from 'lucide-react';
import { getTranslations, type Language, type MascotActionId } from '@/lib/i18n';
import { XP_PER_LEVEL, useMascotStore } from '@/store/useMascotStore';
import { playMascotSound } from '@/lib/sound';

export function LumiActions({ language, onNavigate }: { language: Language; onNavigate: () => void }) {
  const t = getTranslations(language);
  const contextSection = useMascotStore((s) => s.contextSection);
  const xp = useMascotStore((s) => s.xp);
  const level = useMascotStore((s) => s.level);
  const soundEnabled = useMascotStore((s) => s.soundEnabled);
  const setIntrusionLevel = useMascotStore(s => s.setIntrusionLevel);
  const storeReducedMotion = useMascotStore((s) => s.reducedMotion);
  const activeAction = useMascotStore((s) => s.activeAction);
  const proactivePromptActive = useMascotStore((s) => s.proactivePromptActive);
  const isAiThinking = useMascotStore((s) => s.isAiThinking);
  const triggerEvent = useMascotStore((s) => s.triggerEvent);
  const fixCurrentChallengeError = useMascotStore(
    (s) => s.fixCurrentChallengeError
  );
  const advanceChallenge = useMascotStore((s) => s.advanceChallenge);
  const fixEcoField = useMascotStore((s) => s.fixEcoField);
  const fixEcoForm = useMascotStore((s) => s.fixEcoForm);
  const acceptProactiveGuide = useMascotStore((s) => s.acceptProactiveGuide);
  const dismissProactiveCheckIn = useMascotStore(
    (s) => s.dismissProactiveCheckIn
  );
  const say = useMascotStore((s) => s.say);
  const addXp = useMascotStore((s) => s.addXp);
  const generateInventionIdea = useMascotStore(
    (s) => s.generateInventionIdea
  );
  const osReduceMotion = useReducedMotion();
  const reduceMotion = Boolean(storeReducedMotion || osReduceMotion);
  const isAudioMuted = !soundEnabled;
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizLocked, setQuizLocked] = useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const currentLevelXp = xp % XP_PER_LEVEL;
  const xpPercent = Math.min(
    100,
    Math.round((currentLevelXp / XP_PER_LEVEL) * 100)
  );
  const quizBank = t.widget.quizBank;
  const currentQuestion = quizBank[quizIndex] ?? quizBank[0];
  const quizTotal = quizBank.length;
  const scrollToSection = (id: string) => {
    onNavigate();
    const target = document.getElementById(id);
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleConcreteAction = (action: MascotActionId) => {
    playMascotSound('pop', isAudioMuted);
    switch (action) {
      case 'goto_moods':
        scrollToSection('salles');
        break;
      case 'goto_challenge':
        scrollToSection('challenge');
        break;
      case 'goto_hero':
        scrollToSection('hero');
        break;
      case 'goto_about':
        scrollToSection('a-propos');
        break;
      case 'wake_up':
        triggerEvent('mascot_wakeup');
        break;
      case 'enable_discreet':
        setIntrusionLevel('discreet');
        break;
      case 'fix_challenge_error':
        fixCurrentChallengeError();
        scrollToSection('challenge');
        break;
      case 'fix_eco_field':
        fixEcoField();
        scrollToSection('eco-form');
        break;
      case 'fix_eco_form':
        fixEcoForm();
        scrollToSection('eco-form');
        break;
      case 'fill_archive_example':
        useMascotStore.getState().fillArchiveExample();
        scrollToSection('eco-form');
        break;
      case 'goto_eco_form':
        scrollToSection('eco-form');
        break;
      case 'next_challenge_step':
      case 'view_challenge_recap':
        advanceChallenge();
        scrollToSection('challenge');
        break;
      case 'open_flash_quiz':
        setShowQuiz(true);
        say(t.widget.quizStartSay, 'thinking');
        break;
    }
  };

  const handleChallengeShortcut = () => {
    triggerEvent('defi_nuit_info');
    scrollToSection('challenge');
  };

  const handleQuizAnswer = (selectedIndex: number) => {
    if (quizLocked !== null || quizFinished) return;
    const correct = selectedIndex === currentQuestion.correctIndex;
    setQuizLocked(selectedIndex);

    if (correct) {
      setQuizScore((score) => score + 1);
      say(
        t.widget.quizCorrectSay(currentQuestion.explanation),
        'celebrating',
        4500,
        { action: 'goto_challenge' }
      );
      addXp(25);
    } else {
      playMascotSound('error', isAudioMuted);
      say(t.widget.quizWrongSay(currentQuestion.explanation), 'alert', 4500, {
        action: 'enable_discreet',
      });
      addXp(5, { silentSound: true });
    }
  };

  const handleQuizAdvance = () => {
    if (quizIndex >= quizTotal - 1) {
      setQuizFinished(true);
      say(
        t.widget.quizFinishedSay(quizScore, quizTotal),
        quizScore === quizTotal ? 'celebrating' : 'happy',
        4200,
        { action: 'goto_challenge' }
      );
      return;
    }
    setQuizIndex((index) => index + 1);
    setQuizLocked(null);
  };

  const handleQuizReplay = () => {
    setQuizIndex(0);
    setQuizLocked(null);
    setQuizFinished(false);
    setQuizScore(0);
    say(t.widget.quizReplaySay, 'thinking', 3200);
  };

  return (
    <div className="space-y-2 border-t border-[#D4A359]/30 py-3">
          <button tabIndex={0}
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            disabled={isAiThinking}
            onClick={() => {
              void generateInventionIdea().then(() => {
                scrollToSection('eco-form');
              });
            }}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-violet-400/40 bg-violet-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-violet-100 transition hover:bg-violet-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>{t.widget.ai.inventionButton}</span>
          </button>
      {proactivePromptActive && (
        <div className="mb-2 grid grid-cols-2 gap-1.5" role="group">
          <button tabIndex={0}
            type="button"
            onClick={() => {
              const targetSection =
                contextSection === 'eco-form' ? 'challenge' : 'eco-form';
              acceptProactiveGuide();
              scrollToSection(targetSection);
            }}
            className="flex min-h-10 items-center justify-center gap-1 rounded-xl border border-cyan-300/60 bg-cyan-400/20 px-2.5 py-2 text-xs font-bold text-cyan-100 transition hover:bg-cyan-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
            <span className="truncate">{t.lumi.proactiveYesButton}</span>
          </button>
          <button tabIndex={0}
            type="button"
            onClick={dismissProactiveCheckIn}
            className="flex min-h-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 px-2.5 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span className="truncate">{t.lumi.proactiveNoButton}</span>
          </button>
        </div>
      )}

      {!proactivePromptActive &&
        (activeAction === 'fix_eco_field' ||
          activeAction === 'fix_eco_form') && (
          <div className="mb-2 flex flex-col gap-1.5 sm:flex-row">
            <button tabIndex={0}
              type="button"
              onClick={() => handleConcreteAction('fix_eco_form')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-cyan-300/50 bg-cyan-400/15 px-3 py-2 text-xs font-bold text-cyan-100 transition hover:bg-cyan-400/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              <span>{t.actionButtons.fix_eco_form}</span>
            </button>
          </div>
        )}

      {!proactivePromptActive &&
        activeAction &&
        activeAction !== 'fix_eco_field' &&
        activeAction !== 'fix_eco_form' && (
          <button tabIndex={0}
            type="button"
            onClick={() => handleConcreteAction(activeAction)}
            className={`mb-2 flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              activeAction === 'fix_challenge_error'
                ? 'border-amber-300/60 bg-amber-400/15 text-amber-100 hover:bg-amber-400/25'
                : 'border-cyan-300/50 bg-cyan-400/15 text-cyan-100 hover:bg-cyan-400/25'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              {activeAction === 'fix_challenge_error' ? (
                <Wrench className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              )}
              <span>{t.actionButtons[activeAction]}</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-180" />
          </button>
        )}

      <AnimatePresence initial={false}>
        {showQuiz && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, height: 0 }
            }
            className="mb-2 overflow-hidden rounded-xl border border-violet-500/40 bg-slate-900 p-3"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-violet-200">
              <span>
                {quizFinished
                  ? `${t.widget.flashQuizTitle} · ${quizScore}/${quizTotal}`
                  : `${t.widget.flashQuizTitle} · ${quizIndex + 1}/${quizTotal}`}
              </span>
              <button tabIndex={0}
                type="button"
                onClick={() => setShowQuiz(false)}
                className="rounded px-1.5 py-0.5 text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {t.widget.closeQuiz}
              </button>
            </div>

            <div
              className="mb-2 h-1 overflow-hidden rounded-full bg-slate-800"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={quizTotal}
              aria-valuenow={quizFinished ? quizTotal : quizIndex + 1}
              aria-label={t.widget.quizProgressAria}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                style={{
                  width: `${((quizFinished ? quizTotal : quizIndex + 1) / quizTotal) * 100}%`,
                }}
              />
            </div>

            {quizFinished ? (
              <div className="space-y-2">
                <p className="text-xs leading-relaxed text-slate-100">
                  {quizScore === quizTotal
                    ? t.widget.quizPerfect
                    : t.widget.quizGoodTry}
                </p>
                <button tabIndex={0}
                  type="button"
                  onClick={handleQuizReplay}
                  className="rounded-lg bg-violet-400 px-3 py-1.5 text-xs font-bold text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {t.widget.replayQuiz}
                </button>
              </div>
            ) : (
              <>
                <p className="mb-2 text-xs font-medium text-slate-100">
                  {currentQuestion.question}
                </p>
                <div className="flex flex-col gap-1.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const locked = quizLocked !== null;
                    const isRight =
                      idx === currentQuestion.correctIndex;
                    const isPick = quizLocked === idx;
                    let tone =
                      'border-slate-700/80 bg-slate-950 text-slate-200 hover:border-violet-400/60 hover:bg-slate-800';
                    if (locked && isRight) {
                      tone =
                        'border-emerald-400/70 bg-emerald-950/90 text-emerald-100';
                    } else if (locked && isPick) {
                      tone =
                        'border-amber-400/70 bg-amber-950/90 text-amber-100';
                    } else if (locked) {
                      tone =
                        'border-slate-800 bg-slate-950 text-slate-500';
                    }
                    return (
                      <button tabIndex={0}
                        key={`${quizIndex}-${idx}`}
                        type="button"
                        disabled={locked}
                        onClick={() => handleQuizAnswer(idx)}
                        className={`rounded-lg border px-2.5 py-1.5 text-start text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-default ${tone}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizLocked !== null && (
                  <div className="mt-2 space-y-1.5">
                    <p
                      className="text-[11px] leading-relaxed font-medium text-cyan-200"
                      role="status"
                    >
                      {currentQuestion.explanation}
                    </p>
                    <button tabIndex={0}
                      type="button"
                      onClick={handleQuizAdvance}
                      className="rounded-lg border border-slate-700/80 bg-slate-950 px-2.5 py-1 text-[11px] font-semibold text-slate-100 hover:border-cyan-300/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {quizIndex >= quizTotal - 1
                        ? t.widget.seeScore
                        : t.widget.nextQuestion}
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-2 grid grid-cols-4 gap-1.5 sm:gap-2">
        {(
          [
            {
              id: 'help',
              label: t.widget.actions.help,
              icon: HelpCircle,
              onClick: () => triggerEvent('quick_help'),
              tone: 'hover:border-cyan-400/50 hover:text-cyan-200',
            },
            {
              id: 'challenge',
              label: t.widget.actions.challenge,
              icon: Trophy,
              onClick: handleChallengeShortcut,
              tone: 'hover:border-amber-400/50 hover:text-amber-200',
            },
            {
              id: 'tip',
              label: t.widget.actions.tip,
              icon: Sparkles,
              onClick: () => triggerEvent('random_tip'),
              tone: 'hover:border-emerald-400/50 hover:text-emerald-200',
            },
          ] as const
        ).map((action) => (
          <button tabIndex={0}
            key={action.id}
            type="button"
            onClick={action.onClick}
            className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl border border-slate-700/80 bg-slate-900 py-1.5 text-[11px] font-medium text-slate-200 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${action.tone}`}
          >
            <action.icon className="h-3.5 w-3.5" />
            <span>{action.label}</span>
          </button>
        ))}
        <button tabIndex={0}
          type="button"
          aria-expanded={showQuiz}
          onClick={() => {
            const nextShow = !showQuiz;
            setShowQuiz(nextShow);
            playMascotSound('pop', isAudioMuted);
            if (nextShow) {
              say(t.widget.quizStartSay, 'thinking');
            }
          }}
          className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl border py-1.5 text-[11px] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            showQuiz
              ? 'border-violet-400/70 bg-violet-950 text-violet-100'
              : 'border-slate-700/80 bg-slate-900 text-slate-200 hover:border-violet-400/50 hover:text-violet-200'
          }`}
        >
          <BrainCircuit className="h-3.5 w-3.5" />
          <span>{t.widget.actions.quiz}</span>
        </button>
      </div>

      <div className="rounded-xl border border-[#D4A359]/40 bg-[#161B24] px-3 py-2">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-200">
            <Zap className="h-3.5 w-3.5" />
            {t.hero.levelLabel(level)}
          </span>
          <span dir="ltr" className="font-mono text-[11px] text-slate-400">
            {currentLevelXp}/{XP_PER_LEVEL} XP
          </span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={XP_PER_LEVEL}
          aria-valuenow={currentLevelXp}
          aria-label={t.widget.xpProgressAria}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#D4A359] via-[#38BDF8] to-[#34D399]"
            initial={false}
            animate={{ width: `${xpPercent}%` }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 120, damping: 18 }
            }
          />
        </div>
      </div>
    </div>
  );
}
