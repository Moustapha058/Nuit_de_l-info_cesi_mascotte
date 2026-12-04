import { archiveCopy, archiveError, archiveKeys, fields, repairArchive, type ArchiveField } from '@/lib/archive';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  getTranslations,
  type IntrusionLevel,
  type Language,
  type MascotActionId,
  type TimelineEraId,
} from '@/lib/i18n';
import { playMascotSound, resumeAndConfirmAudio } from '@/lib/sound';
import {
  DEFAULT_QUIZ_QUESTIONS,
  fetchMascotContent,
  submitEcoRegistration,
  syncUserProgress,
  type QuizQuestionItem,
} from '@/lib/mascotService';
import type { MascotMood } from '@/lib/supabase';

export type { MascotMood } from '@/lib/supabase';
export type { QuizQuestionItem } from '@/lib/mascotService';
export type { IntrusionLevel, Language, MascotActionId } from '@/lib/i18n';

export const XP_PER_LEVEL = 100;

export interface MascotPosition {
  x: number;
  y: number;
}

export interface MascotEventPreset {
  mood: MascotMood;
  message: string;
  xpReward?: number;
  contextSection?: string;
  oneTimeXp?: boolean;
  duration?: number;
  defaultAction?: MascotActionId;
}

export const MASCOT_TIPS: string[] = [
  'Archive 2006–2046 : en 2046, l’Humanité privilégie la sobriété utile — comme ce musée en SVG léger sans vidéo lourde.',
  'Salle I (Concours Lépine) : un simple condenseur de rosée solaire de poche ou une tuile végétale vaut mille gadgets énergivores.',
  'Salle II (Communs Ouverts) : depuis 2006, 20 éditions de la Nuit de l’Info et les logiciels libres prouvent la force des collectifs.',
  'Salle III (Équipes engagées) : micro-réseaux locaux, prothèses imprimables et traduction universelle rendent le progrès accessible à tous.',
  'Salle IV (Hasards heureux) : la bio-luminescence urbaine sans électricité est née d’une erreur heureuse en laboratoire !',
  'Sécurité Supabase : ne mettez jamais votre clé service_role côté client, utilisez toujours RLS + anon key.',
];

export const MASCOT_EVENT_PRESETS: Record<string, MascotEventPreset> = {
  welcome: {
    mood: 'happy',
    message:
      "Bienvenue au Musée des Réussites de l'Humanité (2006–2046) ! Nos souvenirs du futur s'effacent déjà : explorons les 4 salles ensemble !",
    xpReward: 10,
    contextSection: 'hero',
    oneTimeXp: true,
    duration: 6000,
    defaultAction: 'goto_moods',
  },
  section_hero: {
    mood: 'happy',
    message:
      "Hall d'Accueil 2006–2046 ! Revenus de 2046 à quelques minutes de la 20ᵉ édition, stabilisons la mémoire du musée avant qu'elle ne disparaisse.",
    xpReward: 5,
    contextSection: 'hero',
    oneTimeXp: true,
    duration: 4500,
    defaultAction: 'goto_moods',
  },
  section_timeline: {
    mood: 'thinking',
    message:
      "Frise Chronologique 2006 → 2046 ! Sélectionnez une décennie pour entendre comment l’Humanité a transformé les crises en ingéniosité.",
    xpReward: 5,
    contextSection: 'timeline',
    oneTimeXp: true,
    duration: 4800,
    defaultAction: 'goto_moods',
  },
  section_moods: {
    mood: 'thinking',
    message:
      "Salles du Musée détectées ! Filtrez entre expositions permanentes, éphémères et collections insolites pour entendre l'histoire de chaque trouvaille.",
    xpReward: 10,
    contextSection: 'moods',
    oneTimeXp: true,
    duration: 5000,
    defaultAction: 'goto_challenge',
  },
  section_challenge: {
    mood: 'alert',
    message:
      "Parcours « Conservateur du Futur » ! Répondez aux 5 questions pour fixer les découvertes 2006–2046 dans notre mémoire.",
    xpReward: 10,
    contextSection: 'challenge',
    oneTimeXp: true,
    duration: 5000,
    defaultAction: 'open_flash_quiz',
  },
  'section_eco-form': {
    mood: 'thinking',
    message:
      "Capsule Temporelle ouverte ! Consignez une invention ou aventure humaine (2006–2046) avant que le souvenir ne s'efface (+50 XP).",
    xpReward: 10,
    contextSection: 'eco-form',
    oneTimeXp: true,
    duration: 5000,
    defaultAction: 'fill_archive_example',
  },
  section_architecture: {
    mood: 'thinking',
    message:
      'Archives Techniques : Zustand pilote la mémoire du musée, Framer Motion anime Lumi, et Supabase conserve les réussites.',
    xpReward: 10,
    contextSection: 'architecture',
    oneTimeXp: true,
    duration: 5000,
    defaultAction: 'goto_challenge',
  },
  'section_a-propos': {
    mood: 'happy',
    message:
      "Sortie du Musée atteinte ! Lumi reste 100% SVG, léger et accessible pour inspirer les Nuitudiants jusqu'à l'aube.",
    xpReward: 5,
    contextSection: 'a-propos',
    oneTimeXp: true,
    duration: 4500,
    defaultAction: 'goto_hero',
  },
  mascot_clicked: {
    mood: 'happy',
    message:
      "Chouette, un visiteur curieux ! Posez-moi une question sur le Musée 2006–2046 ou générez une idée pour la Capsule Temporelle.",
    xpReward: 5,
    duration: 3800,
    defaultAction: 'open_flash_quiz',
  },
  mascot_wakeup: {
    mood: 'celebrating',
    message:
      "Mémoire temporelle 2046 calibrée ! Lumi est prête à guider les Nuitudiants à travers les 4 salles du musée.",
    xpReward: 15,
    oneTimeXp: true,
    duration: 4500,
    defaultAction: 'goto_moods',
  },
  challenge_success: {
    mood: 'celebrating',
    message:
      "Souvenir sauvegardé ! Votre équipe stabilise la mémoire 2046 et gagne +35 XP !",
    xpReward: 35,
    contextSection: 'challenge',
    duration: 5000,
    defaultAction: 'next_challenge_step',
  },
  challenge_fail: {
    mood: 'alert',
    message:
      "Souvenir encore flou ! Utilisez mon bouton de correction pour rétablir cette archive 2006–2046.",
    xpReward: 5,
    contextSection: 'challenge',
    duration: 5500,
    defaultAction: 'fix_challenge_error',
  },
  defi_nuit_info: {
    mood: 'celebrating',
    message:
      "Mission 20ᵉ édition : préserver les réussites de 2006 à 2046 dans un musée sobre, vivant et accessible à tous avant l'aube !",
    xpReward: 15,
    duration: 5500,
    defaultAction: 'goto_challenge',
  },
  random_tip: {
    mood: 'thinking',
    message: MASCOT_TIPS[0],
    xpReward: 5,
    duration: 6000,
    defaultAction: 'enable_discreet',
  },
  idle_sleep: {
    mood: 'sleeping',
    message:
      'Zzz... Veille temporelle du musée. Cliquez sur moi pour poursuivre l’exploration 2006–2046 !',
    xpReward: 0,
    defaultAction: 'goto_challenge',
  },
  night_owl_easter_egg: {
    mood: 'celebrating',
    message:
      "Archive secrète 2046 débloquée ! Les Nuitudiants qui veillent tard reçoivent le regard doré de Lumi.",
    xpReward: 25,
    oneTimeXp: true,
    duration: 5500,
    defaultAction: 'goto_challenge',
  },
};

function computeLevel(xp: number): number {
  return Math.max(1, Math.floor(xp / XP_PER_LEVEL) + 1);
}

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `nuit2026-${crypto.randomUUID()}`;
  }
  return `nuit2026-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

let activeSpeechTimer: ReturnType<typeof setTimeout> | null = null;
let contentHydrationStarted = false;

function clearSpeechTimer() {
  if (activeSpeechTimer !== null) {
    clearTimeout(activeSpeechTimer);
    activeSpeechTimer = null;
  }
}

export interface SayOptions {
  action?: MascotActionId | null;
  auto?: boolean;
}

export type EcoFormErrors = Partial<Record<ArchiveField, string>>;

export interface EcoSubmissionRecord {
  curator?: string;
  year?: string;
  description?: string;
  projectName: string;
  email: string;
  goal: string;
  syncedCloud: boolean;
  submittedAt: string;
}


export interface MascotState {
  mood: MascotMood;
  message: string;
  contextSection: string;
  xp: number;
  level: number;
  isOpen: boolean;
  isMuted: boolean;
  soundEnabled: boolean;
  intrusionLevel: IntrusionLevel;
  lastActiveIntrusionLevel: Exclude<IntrusionLevel, 'muted'>;
  language: Language;
  reducedMotion: boolean;
  reducedMotionOverride: boolean | null;
  position: MascotPosition | null;
  isPositionLocked: boolean;
  activeAction: MascotActionId | null;
  visitedSections: string[];
  sessionId: string;
  completedEvents: string[];
  interactionCount: number;
  lastEvent: string | null;
  remoteDialogues: Record<string, MascotEventPreset>;
  quizQuestions: QuizQuestionItem[];
  dbConnected: boolean;

  // Shared challenge & mood form state so Lumi's concrete action buttons work seamlessly
  challengeAnswers: Record<string, number>;
  challengeCursor: number;
  challengePhase: 'play' | 'recap';
  challengeBonusClaimed: boolean;

  // Eco-Code Diagnostic form & 30s proactive wake-up state
  ecoCurator: string;
  ecoYear: string;
  ecoDescription: string;
  ecoProjectName: string;
  ecoEmail: string;
  ecoGoal: string;
  ecoErrors: EcoFormErrors;
  lastInvalidEcoField: ArchiveField | null;
  ecoSubmitted: EcoSubmissionRecord | null;
  ecoSubmissions: EcoSubmissionRecord[];
  proactivePromptActive: boolean;
  proactiveSignal: number;
  inactivityResetNonce: number;

  // AI state
  aiMode: 'unknown' | 'connected' | 'local';
  isAiThinking: boolean;

  // Museum exploration state
  activeExhibitionFilter: 'all' | 'permanent' | 'ephemeral' | 'curiosity';
  activeRoomId: 'all' | 'salle-1' | 'salle-2' | 'salle-3' | 'salle-4';
  visitedExhibits: string[];
  activeTimelineEra: TimelineEraId;
  visitedTimelineEras: TimelineEraId[];

  selectedExpression: MascotMood | null;
  selectExpression: (mood: MascotMood, message: string) => void;
  setLanguage: (lang: Language) => void;
  setIntrusionLevel: (level: IntrusionLevel) => void;
  setReducedMotion: (value: boolean) => void;
  syncSystemReducedMotion: (matches: boolean) => void;
  setPosition: (pos: MascotPosition | null) => void;
  resetPosition: () => void;
  togglePositionLock: () => void;
  setActiveAction: (action: MascotActionId | null) => void;
  resumeSoundAfterPause: boolean | null;
  silenceAndCollapse: () => void;
  say: (
    message: string,
    mood?: MascotMood,
    duration?: number,
    options?: SayOptions
  ) => void;
  setContextSection: (section: string, announce?: boolean) => void;
  triggerEvent: (eventName: string, options?: { auto?: boolean }) => void;
  addXp: (amount: number, options?: { silentSound?: boolean }) => void;
  toggleOpen: () => void;
  setOpen: (open: boolean) => void;
  toggleMuted: () => void;
  toggleSound: () => void;
  resetProgress: () => void;
  hydrateRemoteDialogues: () => Promise<void>;

  // Challenge & form actions
  selectChallengeOption: (question: QuizQuestionItem, idx: number) => void;
  fixCurrentChallengeError: () => void;
  advanceChallenge: () => void;
  claimChallengeBonus: () => void;
  resetChallenge: () => void;

  // Eco-Code form & proactive 30s wake-up actions
  setEcoField: (field: ArchiveField, value: string) => void;
  triggerFormError: (field?: ArchiveField) => boolean;
  submitEcoForm: () => Promise<boolean>;
  fixEcoField: (field?: ArchiveField) => void;
  fixEcoForm: () => void;
  fillArchiveExample: () => void;
  resetEcoForm: () => void;
  triggerProactiveCheckIn: () => void;
  acceptProactiveGuide: () => void;
  dismissProactiveCheckIn: () => void;

  // AI actions
  checkAiAvailability: () => Promise<void>;
  askLumiAi: (question: string) => Promise<void>;
  generateInventionIdea: () => Promise<void>;

  // Museum exploration actions
  setExhibitionFilter: (filter: 'all' | 'permanent' | 'ephemeral' | 'curiosity') => void;
  setActiveRoomId: (room: 'all' | 'salle-1' | 'salle-2' | 'salle-3' | 'salle-4') => void;
  inspectExhibit: (exhibitId: string, story: string, mood: MascotMood) => void;
  selectTimelineEra: (eraId: TimelineEraId, lumiNote: string) => void;
}

const INITIAL_MESSAGE = getTranslations('fr').lumi.initialMessage;

export const useMascotStore = create<MascotState>()(
  persist(
    (update, get) => {
      // Background events may update dialogue, but only the gallery changes a pinned expression.
      const set = (patch: Partial<MascotState>) => {
        const selected = get().selectedExpression;
        update(selected && patch.mood ? { ...patch, mood: selected } : patch);
      };
      return {
      selectedExpression: null,
      mood: 'idle',
      message: INITIAL_MESSAGE,
      contextSection: 'hero',
      xp: 0,
      level: 1,
      isOpen: false,
      isMuted: false,
      soundEnabled: true,
      intrusionLevel: 'balanced',
      lastActiveIntrusionLevel: 'balanced',
      language: 'fr',
      reducedMotion: false,
      reducedMotionOverride: null,
      position: null,
      isPositionLocked: false,
      activeAction: 'goto_moods',
      visitedSections: ['hero'],
      sessionId: generateSessionId(),
      completedEvents: [],
      interactionCount: 0,
      lastEvent: null,
      remoteDialogues: {},
      quizQuestions: DEFAULT_QUIZ_QUESTIONS,
      dbConnected: false,

      challengeAnswers: {},
      challengeCursor: 0,
      challengePhase: 'play',
      challengeBonusClaimed: false,

      ecoCurator: '', ecoYear: '', ecoDescription: '',
      ecoProjectName: '',
      ecoEmail: '',
      ecoGoal: '',
      ecoErrors: {},
      lastInvalidEcoField: null,
      ecoSubmitted: null,
      ecoSubmissions: [],
      proactivePromptActive: false,
      proactiveSignal: 0,
      inactivityResetNonce: 0,

      aiMode: 'unknown',
      isAiThinking: false,

      activeExhibitionFilter: 'all',
      activeRoomId: 'all',
      visitedExhibits: [],
      activeTimelineEra: '2006-2015',
      visitedTimelineEras: ['2006-2015'],

      selectExpression: (mood, message) => {
        clearSpeechTimer();
        update({ mood, selectedExpression: mood, message, proactivePromptActive: false });
      },

      setLanguage: (lang) => {
        const current = get();
        if (current.language === lang) return;
        const t = getTranslations(lang);
        const quiet = current.intrusionLevel === 'muted' || current.isMuted;
        playMascotSound('pop', quiet);
        set({ language: lang });
        get().say(t.lumi.languageChanged, 'happy', 5000, {
          action: current.activeAction ?? 'goto_moods',
        });
      },

      setIntrusionLevel: (nextLevel) => {
        const current = get();
        const t = getTranslations(current.language);
        clearSpeechTimer();

        if (nextLevel === 'muted') {
          set({
            intrusionLevel: 'muted',
            isMuted: true,
            soundEnabled: false,
            isOpen: false,
            mood: 'idle',
            message: t.lumi.intrusionChanged.muted,
            activeAction: null,
            proactivePromptActive: false,
          });
          return;
        }

        const shouldPlaySound = current.intrusionLevel === 'muted' ? (current.resumeSoundAfterPause ?? true) : current.soundEnabled;
        if (shouldPlaySound) {
          resumeAndConfirmAudio();
        }
        set({
          resumeSoundAfterPause: null,
          intrusionLevel: nextLevel,
          lastActiveIntrusionLevel: nextLevel,
          isMuted: !shouldPlaySound,
          soundEnabled: shouldPlaySound,
        });

        const nextAction: MascotActionId =
          nextLevel === 'clippy' ? 'open_flash_quiz' : 'goto_challenge';
        const nextMood: MascotMood =
          nextLevel === 'clippy' ? 'alert' : 'happy';

        get().say(t.lumi.intrusionChanged[nextLevel], nextMood, 5000, {
          action: nextAction,
        });
      },

      setReducedMotion: (value) => {
        set({
          reducedMotion: value,
          reducedMotionOverride: value,
        });
      },

      syncSystemReducedMotion: (matches) => {
        const current = get();
        if (current.reducedMotionOverride === null && current.reducedMotion !== matches) {
          set({ reducedMotion: matches });
        }
      },

      setPosition: (pos) => {
        set({ position: pos });
      },

      resetPosition: () => {
        const current = get();
        const t = getTranslations(current.language);
        const quiet = current.intrusionLevel === 'muted' || current.isMuted;
        playMascotSound('pop', quiet);
        set({ position: null });
        if (!quiet) {
          get().say(t.lumi.positionResetSay, 'happy', 3500, {
            action: current.activeAction,
          });
        }
      },

      togglePositionLock: () => {
        const current = get();
        const nextLocked = !current.isPositionLocked;
        const t = getTranslations(current.language);
        const quiet = current.intrusionLevel === 'muted' || current.isMuted;
        playMascotSound('pop', quiet);
        set({ isPositionLocked: nextLocked });
        if (!quiet) {
          get().say(
            nextLocked ? t.lumi.positionLockedSay : t.lumi.positionUnlockedSay,
            'thinking',
            3500,
            { action: current.activeAction }
          );
        }
      },

      setActiveAction: (action) => set({ activeAction: action }),

      resumeSoundAfterPause: null,
      silenceAndCollapse: () => {
        clearSpeechTimer();
        const current = get();
        const t = getTranslations(current.language);
        set({
          resumeSoundAfterPause: current.soundEnabled,
          intrusionLevel: 'muted',
          isMuted: true,
          soundEnabled: false,
          isOpen: false,
          mood: 'idle',
          message: t.lumi.mutedMessage,
          activeAction: null,
          proactivePromptActive: false,
        });
      },

      say: (message, mood, duration, options) => {
        clearSpeechTimer();
        const state = get();
        const nextMood = mood ?? state.mood;
        const isQuiet = state.intrusionLevel === 'muted';
        const isDiscreet = state.intrusionLevel === 'discreet';
        const isAuto = Boolean(options?.auto);

        const shouldOpen = isQuiet
          ? false
          : isAuto
            ? !isDiscreet
            : true;

        set({
          message,
          mood: nextMood,
          proactivePromptActive: false,
          ...(options && 'action' in options
            ? { activeAction: options.action ?? null }
            : {}),
          ...(shouldOpen ? { isOpen: true } : {}),
        });

        if (!state.selectedExpression && duration && duration > 0) {
          activeSpeechTimer = setTimeout(() => {
            const current = get();
            if (current.message === message && current.mood !== 'sleeping') {
              set({ mood: 'idle' });
            }
            activeSpeechTimer = null;
          }, duration);
        }
      },

      setContextSection: (section, announce = true) => {
        const current = get();
        if (current.contextSection === section) return;

        const alreadyVisited = current.visitedSections.includes(section);
        const nextVisited = alreadyVisited
          ? current.visitedSections
          : [...current.visitedSections, section];

        set({
          contextSection: section,
          visitedSections: nextVisited,
        });

        if (!announce) return;
        if (current.intrusionLevel === 'muted') return;

        // Balanced mode opens automatically on first visit to a section,
        // and updates quietly if the user scrolls back to an already visited section.
        const eventKey = `section_${section}`;
        if (MASCOT_EVENT_PRESETS[eventKey] || current.remoteDialogues[eventKey]) {
          const shouldStayQuiet =
            current.intrusionLevel === 'discreet' ||
            (current.intrusionLevel === 'balanced' && alreadyVisited);
          get().triggerEvent(eventKey, { auto: shouldStayQuiet || current.intrusionLevel === 'balanced' });
        }
      },

      triggerEvent: (eventName, options) => {
        const state = get();
        const t = getTranslations(state.language);
        const isAuto = Boolean(options?.auto);
        const isVisualMuted = state.intrusionLevel === 'muted';
        const isAudioMuted = isVisualMuted || !state.soundEnabled;
        const isClippy = state.intrusionLevel === 'clippy';

        const remotePreset = state.remoteDialogues[eventName];
        const localPreset = MASCOT_EVENT_PRESETS[eventName];
        const preset =
          state.language === 'fr'
            ? (remotePreset ?? localPreset)
            : (localPreset ?? remotePreset);

        const clippyLine = isClippy ? t.lumi.clippyEvents[eventName] : undefined;
        const localizedEventMessage =
          clippyLine ??
          (state.language === 'fr'
            ? (preset?.message ?? t.lumi.events[eventName])
            : (t.lumi.events[eventName] ?? preset?.message));

        let resolvedMessage =
          localizedEventMessage ?? t.lumi.fallbackEvent(eventName);
        let resolvedMood: MascotMood = preset?.mood ?? 'happy';
        let resolvedAction: MascotActionId | null = preset?.defaultAction ?? null;

        if (eventName === 'random_tip') {
          const tips = t.lumi.tips;
          const tip = tips[Math.floor(Math.random() * tips.length)] ?? tips[0];
          resolvedMessage = isClippy ? `📎 ${tip}` : tip;
          resolvedMood = 'thinking';
          resolvedAction = 'enable_discreet';
        } else if (eventName === 'quick_help') {
          resolvedMessage =
            t.lumi.sectionHelp[state.contextSection] ??
            t.lumi.sectionHelp.general;
          resolvedMood = 'thinking';
          resolvedAction =
            MASCOT_EVENT_PRESETS[`section_${state.contextSection}`]?.defaultAction ?? 'goto_moods';
        } else if (eventName === 'idle_sleep') {
          resolvedAction =
            state.contextSection === 'challenge' ? 'wake_up' : 'goto_challenge';
        }

        const alreadyCompleted = state.completedEvents.includes(eventName);
        const shouldRewardXp =
          (preset?.xpReward ?? 0) > 0 && !(preset?.oneTimeXp && alreadyCompleted);
        const xpGained = shouldRewardXp ? (preset?.xpReward ?? 0) : 0;

        const nextCompleted =
          preset?.oneTimeXp && !alreadyCompleted
            ? [...state.completedEvents, eventName]
            : state.completedEvents;

        const nextSection = preset?.contextSection ?? state.contextSection;
        const nextInteractions = state.interactionCount + 1;

        set({
          contextSection: nextSection,
          completedEvents: nextCompleted,
          interactionCount: nextInteractions,
          lastEvent: eventName,
          proactivePromptActive: false,
        });

        if (isVisualMuted) {
          if (eventName === 'idle_sleep') {
            set({ mood: 'sleeping', message: resolvedMessage, activeAction: resolvedAction });
          }
          return;
        }

        const isDiscreet = state.intrusionLevel === 'discreet';
        const isSectionRepeatInBalanced =
          state.intrusionLevel === 'balanced' &&
          eventName.startsWith('section_') &&
          isAuto &&
          state.completedEvents.includes(eventName);

        get().say(resolvedMessage, resolvedMood, preset?.duration ?? 4500, {
          action: resolvedAction,
          auto: isAuto || isDiscreet || isSectionRepeatInBalanced,
        });

        if (xpGained > 0) {
          if (eventName === 'challenge_fail') {
            playMascotSound('error', isAudioMuted);
            get().addXp(xpGained, { silentSound: true });
          } else {
            get().addXp(xpGained);
          }
        } else {
          if (
            eventName === 'mascot_clicked' ||
            eventName === 'quick_help' ||
            eventName === 'random_tip'
          ) {
            playMascotSound('pop', isAudioMuted);
          }
          syncUserProgress(state.sessionId, state.xp, state.level, nextInteractions);
        }
      },

      addXp: (amount, options) => {
        if (amount <= 0) return;

        const prevState = get();
        const nextXp = prevState.xp + amount;
        const nextLevel = computeLevel(nextXp);
        const leveledUp = nextLevel > prevState.level;
        const visualMuted = prevState.intrusionLevel === 'muted';
        const audioMuted = visualMuted || !prevState.soundEnabled;

        set({
          xp: nextXp,
          level: nextLevel,
        });

        if (!options?.silentSound) {
          playMascotSound(leveledUp ? 'levelUp' : 'xp', audioMuted);
        }

        if (leveledUp && !visualMuted) {
          const t = getTranslations(prevState.language);
          get().say(t.lumi.levelUp(nextLevel, nextXp), 'celebrating', 6000, {
            action: prevState.activeAction ?? 'goto_challenge',
            auto: prevState.intrusionLevel === 'discreet',
          });
        }

        syncUserProgress(
          prevState.sessionId,
          nextXp,
          nextLevel,
          prevState.interactionCount
        );
      },

      toggleOpen: () => {
        const current = get();
        const willOpen = !current.isOpen;
        const quiet = current.intrusionLevel === 'muted' || current.isMuted;
        if (willOpen) {
          playMascotSound('pop', quiet);
        }
        set({
          isOpen: willOpen,
          ...(current.mood === 'sleeping' ? { mood: 'happy' as MascotMood } : {}),
        });
      },

      setOpen: (open) => set({ isOpen: open }),

      toggleSound: () => {
        const current = get();
        const nextSound = !current.soundEnabled;
        const t = getTranslations(current.language);
        const nextIntrusion =
          nextSound && current.intrusionLevel === 'muted'
            ? 'balanced'
            : current.intrusionLevel;

        if (nextSound) {
          resumeAndConfirmAudio();
        }

        set({
          soundEnabled: nextSound,
          isMuted: !nextSound,
          intrusionLevel: nextIntrusion,
          ...(nextIntrusion !== 'muted'
            ? { lastActiveIntrusionLevel: nextIntrusion }
            : {}),
          ...(current.isOpen
            ? {
                message: nextSound ? t.lumi.unmutedMessage : t.lumi.mutedMessage,
                mood: nextSound ? 'happy' : 'idle',
              }
            : {}),
        });
      },

      toggleMuted: () => {
        get().toggleSound();
      },

      resetProgress: () => {
        clearSpeechTimer();
        const current = get();
        const t = getTranslations(current.language);
        set({
          xp: 0,
          level: 1,
          completedEvents: [],
          interactionCount: 0,
          lastEvent: null,
          mood: 'idle',
          message: t.lumi.initialMessage,
          activeAction: 'goto_moods',
          visitedSections: ['hero'],
          visitedExhibits: [],
          visitedTimelineEras: ['2006-2015'],
        });
        syncUserProgress(current.sessionId, 0, 1, 0);
      },

      hydrateRemoteDialogues: async () => {
        if (contentHydrationStarted) return;
        contentHydrationStarted = true;

        const { dialogues, questions, connected } = await fetchMascotContent();

        const mapped: Record<string, MascotEventPreset> = {};
        for (const item of dialogues) {
          const base = MASCOT_EVENT_PRESETS[item.context_key];
          mapped[item.context_key] = {
            mood: item.mood,
            message: item.content,
            xpReward: base?.xpReward ?? 5,
            contextSection: base?.contextSection,
            oneTimeXp:
              base?.oneTimeXp ??
              (item.context_key.startsWith('section_') || item.context_key === 'welcome'),
            duration: base?.duration ?? 5000,
            defaultAction: base?.defaultAction,
          };
        }

        set({
          remoteDialogues: mapped,
          quizQuestions: questions,
          dbConnected: connected,
        });
      },

      selectChallengeOption: (q, idx) => {
        const state = get();
        if (state.challengeAnswers[q.id] !== undefined) return;

        const t = getTranslations(state.language);
        const total = state.quizQuestions.length;
        const isLast = state.challengeCursor >= total - 1;
        const nextAnswers = { ...state.challengeAnswers, [q.id]: idx };
        set({ challengeAnswers: nextAnswers });

        if (idx === q.correctIndex) {
          const nextStepAction: MascotActionId = isLast
            ? 'view_challenge_recap'
            : 'next_challenge_step';
          state.triggerEvent('challenge_success');
          if (state.intrusionLevel !== 'muted') {
            get().say(
              t.challenge.correctFeedbackSay(q.explanation),
              'celebrating',
              5500,
              {
                action: nextStepAction,
                auto: state.intrusionLevel === 'discreet',
              }
            );
          }
        } else {
          state.triggerEvent('challenge_fail');
          if (state.intrusionLevel !== 'muted') {
            const errorMsg =
              state.intrusionLevel === 'clippy'
                ? `${t.lumi.clippyEvents.challenge_fail} — ${q.explanation}`
                : t.lumi.challengeErrorTargetedSay(q.explanation);
            get().say(errorMsg, 'alert', 6500, {
              action: 'fix_challenge_error',
              auto: state.intrusionLevel === 'discreet',
            });
          }
        }
      },

      fixCurrentChallengeError: () => {
        const state = get();
        const t = getTranslations(state.language);
        const rawQuestions = state.quizQuestions;
        const q = rawQuestions[state.challengeCursor] ?? rawQuestions[0];
        if (!q) return;

        const translated =
          state.language === 'fr'
            ? null
            : t.challenge.questions.find((item) => item.orderIndex === q.orderIndex) ??
              t.challenge.questions[state.challengeCursor];

        const correctIndex = translated?.correctIndex ?? q.correctIndex;
        const explanation = translated?.explanation ?? q.explanation;

        const isLast = state.challengeCursor >= rawQuestions.length - 1;
        const nextStepAction: MascotActionId = isLast
          ? 'view_challenge_recap'
          : 'next_challenge_step';

        set({
          challengeAnswers: {
            ...state.challengeAnswers,
            [q.id]: correctIndex,
          },
          challengePhase: 'play',
        });

        get().addXp(35);
        get().say(t.lumi.challengeFixedSay(explanation), 'celebrating', 5500, {
          action: nextStepAction,
        });
      },

      advanceChallenge: () => {
        const state = get();
        const t = getTranslations(state.language);
        const total = state.quizQuestions.length;

        if (state.challengeCursor >= total - 1) {
          const correctCount = state.quizQuestions.filter((q, idx) => {
            const tr =
              state.language === 'fr'
                ? null
                : t.challenge.questions.find((i) => i.orderIndex === q.orderIndex) ??
                  t.challenge.questions[idx];
            const rightIdx = tr?.correctIndex ?? q.correctIndex;
            return state.challengeAnswers[q.id] === rightIdx;
          }).length;

          const rankTitle =
            correctCount >= total
              ? t.challenge.ranks.perfect.title
              : correctCount >= Math.max(1, total - 1)
                ? t.challenge.ranks.high.title
                : correctCount >= 2
                  ? t.challenge.ranks.mid.title
                  : t.challenge.ranks.starter.title;

          set({ challengePhase: 'recap' });
          if (state.intrusionLevel !== 'muted') {
            get().say(
              t.challenge.recapSay(correctCount, total, rankTitle),
              correctCount >= Math.max(1, total - 1) ? 'celebrating' : 'happy',
              5500,
              { action: 'goto_about', auto: state.intrusionLevel === 'discreet' }
            );
          }
          return;
        }

        set({ challengeCursor: state.challengeCursor + 1 });
      },

      claimChallengeBonus: () => {
        const state = get();
        if (state.challengeBonusClaimed) return;
        const t = getTranslations(state.language);
        const total = state.quizQuestions.length;
        const correctCount = state.quizQuestions.filter((q, idx) => {
          const tr =
            state.language === 'fr'
              ? null
              : t.challenge.questions.find((i) => i.orderIndex === q.orderIndex) ??
                t.challenge.questions[idx];
          const rightIdx = tr?.correctIndex ?? q.correctIndex;
          return state.challengeAnswers[q.id] === rightIdx;
        }).length;
        const rankTitle =
          correctCount >= total
            ? t.challenge.ranks.perfect.title
            : correctCount >= Math.max(1, total - 1)
              ? t.challenge.ranks.high.title
              : correctCount >= 2
                ? t.challenge.ranks.mid.title
                : t.challenge.ranks.starter.title;

        set({ challengeBonusClaimed: true });
        get().addXp(50);
        if (state.intrusionLevel !== 'muted') {
          get().say(
            t.challenge.bonusSay(correctCount, total, rankTitle),
            'celebrating',
            6500,
            { action: 'goto_about', auto: state.intrusionLevel === 'discreet' }
          );
        }
      },

      resetChallenge: () => {
        const state = get();
        const t = getTranslations(state.language);
        set({
          challengeAnswers: {},
          challengeCursor: 0,
          challengePhase: 'play',
        });
        if (state.intrusionLevel !== 'muted') {
          get().say(
            t.challenge.resetSay(state.quizQuestions.length),
            'thinking',
            4000,
            { action: 'goto_challenge', auto: state.intrusionLevel === 'discreet' }
          );
        }
      },

      setEcoField: (field, value) => {
        const state = get();
        const ecoErrors = { ...state.ecoErrors };
        if (ecoErrors[field]) {
          const error = archiveError(field, value, state.language);
          if (error) ecoErrors[field] = error;
          else delete ecoErrors[field];
        }
        set({ [archiveKeys[field]]: value, ecoErrors });
      },

      triggerFormError: (targetField) => {
        const state = get();
        const ecoErrors: EcoFormErrors = {};
        for (const field of fields) {
          if (targetField && field !== targetField && !state.ecoErrors[field]) continue;
          const error = archiveError(field, state[archiveKeys[field]], state.language);
          if (error) ecoErrors[field] = error;
        }
        const invalid = fields.find(field => ecoErrors[field]);
        set({ ecoErrors, lastInvalidEcoField: invalid ?? null });
        if (!invalid) return true;
        const t = getTranslations(state.language);
        state.say(t.lumi.ecoFormErrorSay(Object.values(ecoErrors)), 'alert', 0, { action: 'fix_eco_form' });
        return false;
      },

      submitEcoForm: async () => {
        const state = get();
        const isValid = state.triggerFormError();
        if (!isValid) {
          return false;
        }

        const t = getTranslations(state.language);
        const name = state.ecoProjectName.trim();
        const email = state.ecoEmail.trim();
        const goal = state.ecoGoal.trim();

        const recordBase: EcoSubmissionRecord = {
          curator: state.ecoCurator.trim(), year: state.ecoYear, description: state.ecoDescription.trim(),
          projectName: name,
          email,
          goal,
          syncedCloud: false,
          submittedAt: new Date().toISOString(),
        };

        set({
          ecoErrors: {},
          lastInvalidEcoField: null,
          ecoSubmitted: recordBase,
          ecoSubmissions: [recordBase, ...state.ecoSubmissions].slice(0, 10),
        });

        get().addXp(50);
        if (state.intrusionLevel !== 'muted') {
          get().say(t.lumi.ecoFormSuccessSay(name), 'celebrating', 6500, {
            action: 'goto_about',
            auto: state.intrusionLevel === 'discreet',
          });
        }

        const synced = await submitEcoRegistration({
          sessionId: state.sessionId,
          projectName: name,
          email,
          goal,
        });

        if (synced) {
          const syncedRecord = { ...recordBase, syncedCloud: true };
          const latest = get();
          set({
            ecoSubmitted: latest.ecoSubmitted === recordBase ? syncedRecord : latest.ecoSubmitted,
            ecoSubmissions: latest.ecoSubmissions.map(record => record === recordBase ? syncedRecord : record),
          });
        }
        return true;
      },

      fixEcoField: () => get().fixEcoForm(),

      fillArchiveExample: () => {
        const state = get();
        if (state.ecoSubmitted) return;
        set({ ...repairArchive(state, state.language), ecoErrors: {}, lastInvalidEcoField: null });
      },

      fixEcoForm: () => {
        const state = get();
        if (!Object.keys(state.ecoErrors).length) return;
        if (!fields.some(field => archiveError(field, state[archiveKeys[field]], state.language))) return;
        set({ ...repairArchive(state, state.language), ecoErrors: {}, lastInvalidEcoField: null });
        state.addXp(15);
        state.say(archiveCopy[state.language].done, 'celebrating', 5500, { action: null });
      },

      resetEcoForm: () => {
        set({
          ecoCurator: '', ecoYear: '', ecoDescription: '',
      ecoProjectName: '',
          ecoEmail: '',
          ecoGoal: '',
          ecoErrors: {},
          lastInvalidEcoField: null,
          ecoSubmitted: null,
        });
      },

      triggerProactiveCheckIn: () => {
        const state = get();
        if (state.intrusionLevel === 'muted') return;

        clearSpeechTimer();
        const t = getTranslations(state.language);
        playMascotSound('pop', !state.soundEnabled);

        set({
          mood: 'thinking',
          message: t.lumi.proactiveCheckIn,
          isOpen: true,
          proactivePromptActive: true,
          proactiveSignal: Date.now(),
          activeAction: null,
          interactionCount: state.interactionCount + 1,
        });
      },

      acceptProactiveGuide: () => {
        const state = get();
        const t = getTranslations(state.language);
        playMascotSound('pop', !state.soundEnabled);
        set({
          proactivePromptActive: false,
          mood: 'happy',
          message: t.lumi.proactiveGuideReply,
          activeAction:
            state.contextSection === 'eco-form' ? 'goto_challenge' : 'goto_eco_form',
        });
      },

      dismissProactiveCheckIn: () => {
        const state = get();
        set({
          proactivePromptActive: false,
          isOpen: false,
          mood: 'idle',
          inactivityResetNonce: state.inactivityResetNonce + 1,
        });
      },

      checkAiAvailability: async () => {
        try {
          const res = await fetch('/api/lumi', { method: 'GET' });
          if (!res.ok) {
            set({ aiMode: 'local' });
            return;
          }
          const data = (await res.json()) as { available?: boolean };
          set({ aiMode: data.available ? 'connected' : 'local' });
        } catch {
          set({ aiMode: 'local' });
        }
      },

      askLumiAi: async (question) => {
        const trimmed = question.trim();
        if (!trimmed) return;
        const state = get();
        const t = getTranslations(state.language);
        const audioMuted = !state.soundEnabled || state.intrusionLevel === 'muted';

        playMascotSound('pop', audioMuted);
        set({
          isAiThinking: true,
          mood: 'thinking',
          isOpen: true,
          proactivePromptActive: false,
          interactionCount: state.interactionCount + 1,
        });

        try {
          const res = await fetch('/api/lumi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              mode: 'chat',
              language: state.language,
              section: state.contextSection,
              intrusionLevel: state.intrusionLevel,
              message: trimmed,
            }),
          });
          const data = (await res.json()) as {
            reply?: string | null;
            fallback?: boolean;
          };

          if (!data.fallback && data.reply) {
            set({ aiMode: 'connected', isAiThinking: false });
            get().say(data.reply, 'happy', 7500, {
              action: 'goto_eco_form',
            });
            get().addXp(10);
            return;
          }
        } catch {
          // Bascule proprement vers la réponse locale ci-dessous
        }

        const localReplies = t.widget.ai.localChatReplies;
        const idx = state.interactionCount % localReplies.length;
        const fallbackReply = localReplies[idx] ?? localReplies[0];
        set({ aiMode: 'local', isAiThinking: false });
        get().say(fallbackReply, 'happy', 6500, {
          action: 'goto_eco_form',
        });
        get().addXp(5);
      },

      generateInventionIdea: async () => {
        const state = get();
        const t = getTranslations(state.language);
        const audioMuted = !state.soundEnabled || state.intrusionLevel === 'muted';

        playMascotSound('pop', audioMuted);
        set({
          isAiThinking: true,
          mood: 'thinking',
          isOpen: true,
          proactivePromptActive: false,
          interactionCount: state.interactionCount + 1,
        });

        try {
          const res = await fetch('/api/lumi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              mode: 'invention',
              language: state.language,
              section: state.contextSection,
              intrusionLevel: state.intrusionLevel,
            }),
          });
          const data = (await res.json()) as {
            reply?: string | null;
            invention?: { projectName: string; goal: string };
            fallback?: boolean;
          };

          if (!data.fallback && data.reply && data.invention) {
            const nextErrors = { ...get().ecoErrors };
            delete nextErrors.projectName;
            delete nextErrors.goal;

            set({
              aiMode: 'connected',
              isAiThinking: false,
              ecoProjectName: data.invention.projectName,
              ecoGoal: data.invention.goal,
              ecoSubmitted: null,
              ecoErrors: nextErrors,
            });
            get().say(data.reply, 'celebrating', 7500, {
              action: 'goto_eco_form',
            });
            get().addXp(15);
            return;
          }
        } catch {
          // Bascule proprement vers la banque d'inventions locales 2046
        }

        const bank = t.widget.ai.localInventions;
        const idea = bank[state.interactionCount % bank.length] ?? bank[0];
        const nextErrors = { ...get().ecoErrors };
        delete nextErrors.projectName;
        delete nextErrors.goal;

        set({
          aiMode: 'local',
          isAiThinking: false,
          ecoProjectName: idea.projectName,
          ecoGoal: idea.goal,
          ecoSubmitted: null,
          ecoErrors: nextErrors,
        });
        get().say(idea.reply, 'celebrating', 7500, {
          action: 'goto_eco_form',
        });
        get().addXp(10);
      },

      setExhibitionFilter: (filter) => {
        const state = get();
        const audioMuted = !state.soundEnabled || state.intrusionLevel === 'muted';
        playMascotSound('pop', audioMuted);
        set({ activeExhibitionFilter: filter });
        if (state.intrusionLevel !== 'muted') {
          const t = getTranslations(state.language);
          get().say(t.moodLab.filterReplies[filter], 'thinking', 4800, {
            action: 'goto_challenge',
            auto: state.intrusionLevel === 'discreet',
          });
        }
      },

      setActiveRoomId: (room) => {
        const state = get();
        const audioMuted = !state.soundEnabled || state.intrusionLevel === 'muted';
        playMascotSound('pop', audioMuted);
        set({ activeRoomId: room, activeExhibitionFilter: room === 'all' ? 'all' : state.activeExhibitionFilter });
        if (state.intrusionLevel !== 'muted') {
          const t = getTranslations(state.language);
          get().say(t.moodLab.roomReplies[room], 'happy', 5200, {
            action: 'goto_challenge',
            auto: state.intrusionLevel === 'discreet',
          });
        }
      },

      inspectExhibit: (exhibitId, story, mood) => {
        const state = get();
        const audioMuted = !state.soundEnabled || state.intrusionLevel === 'muted';
        playMascotSound('pop', audioMuted);
        const already = state.visitedExhibits.includes(exhibitId);
        set({
          visitedExhibits: already
            ? state.visitedExhibits
            : [...state.visitedExhibits, exhibitId],
          interactionCount: state.interactionCount + 1,
        });
        if (state.intrusionLevel !== 'muted') {
          get().say(story, mood, 6500, {
            action: 'goto_challenge',
          });
        }
        if (!already) {
          get().addXp(10, { silentSound: true });
        }
      },

      selectTimelineEra: (eraId, lumiNote) => {
        const state = get();
        const audioMuted = !state.soundEnabled || state.intrusionLevel === 'muted';
        playMascotSound('pop', audioMuted);
        const already = state.visitedTimelineEras.includes(eraId);
        set({
          activeTimelineEra: eraId,
          visitedTimelineEras: already
            ? state.visitedTimelineEras
            : [...state.visitedTimelineEras, eraId],
          interactionCount: state.interactionCount + 1,
        });
        if (state.intrusionLevel !== 'muted') {
          get().say(lumiNote, 'thinking', 6500, {
            action: 'goto_moods',
          });
        }
        if (!already) {
          get().addXp(5, { silentSound: true });
        }
      },
      };
    },
    {
      name: 'nuit-info-2026-mascot',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        selectedExpression: state.selectedExpression,
        xp: state.xp,
        level: state.level,
        isMuted: !(state.resumeSoundAfterPause ?? state.soundEnabled),
        soundEnabled: state.resumeSoundAfterPause ?? state.soundEnabled,
        intrusionLevel: state.resumeSoundAfterPause === null ? state.intrusionLevel : state.lastActiveIntrusionLevel,
        lastActiveIntrusionLevel: state.lastActiveIntrusionLevel,
        language: state.language,
        reducedMotion: state.reducedMotion,
        reducedMotionOverride: state.reducedMotionOverride,
        position: state.position,
        isPositionLocked: state.isPositionLocked,
        ecoSubmissions: state.ecoSubmissions,
        visitedExhibits: state.visitedExhibits,
        visitedTimelineEras: state.visitedTimelineEras,
        sessionId: state.sessionId,
        completedEvents: state.completedEvents,
        interactionCount: state.interactionCount,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        if (state.selectedExpression) state.mood = state.selectedExpression;
        if (typeof state.soundEnabled !== 'boolean') {
          state.soundEnabled = !state.isMuted;
        }
        state.isMuted = !state.soundEnabled;
        if (state.language !== 'fr' && !state.lastEvent) {
          state.message = getTranslations(state.language).lumi.initialMessage;
        }
      },
    }
  )
);
