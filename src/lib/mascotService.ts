import {
  getSupabaseClient,
  type Json,
  type MascotMood,
} from '@/lib/supabase';

export interface MascotDialogueItem {
  context_key: string;
  mood: MascotMood;
  content: string;
}

export interface QuizQuestionItem {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
  orderIndex: number;
}

export interface LeaderboardEntry {
  session_id: string;
  xp: number;
  level: number;
  interactions_count: number;
  updated_at: string;
}

export interface EcoRegistrationPayload {
  sessionId: string;
  projectName: string;
  email: string;
  goal: string;
}

export interface MascotContentResult {
  dialogues: MascotDialogueItem[];
  questions: QuizQuestionItem[];
  connected: boolean;
}

export const DEFAULT_DIALOGUES: MascotDialogueItem[] = [
  {
    context_key: 'welcome',
    mood: 'happy',
    content:
      "Bienvenue au Musée des Réussites de l'Humanité (2006–2046) ! Nos souvenirs du futur s'effacent déjà : explorons les 4 salles ensemble !",
  },
  {
    context_key: 'section_hero',
    mood: 'happy',
    content:
      "Hall d'Accueil 2006–2046 ! Revenus de 2046 à quelques minutes de la 20ᵉ édition, stabilisons la mémoire du musée avant qu'elle ne disparaisse.",
  },
  {
    context_key: 'section_timeline',
    mood: 'thinking',
    content:
      "Frise Chronologique 2006 → 2046 ! Parcourez les quatre décennies de génie humain, de l’éveil des communs jusqu’à la symbiose de 2046.",
  },
  {
    context_key: 'section_moods',
    mood: 'thinking',
    content:
      "Salles du Musée détectées ! Filtrez entre expositions permanentes, éphémères et collections insolites pour entendre l'histoire de chaque trouvaille.",
  },
  {
    context_key: 'section_challenge',
    mood: 'alert',
    content:
      "Parcours « Sauver les Souvenirs du Futur » ! Répondez aux 4 étapes pour fixer les découvertes 2006–2046 dans notre mémoire.",
  },
  {
    context_key: 'section_eco-form',
    mood: 'thinking',
    content:
      "Capsule Temporelle ouverte ! Consignez une invention ou aventure humaine (2006–2046) avant que le souvenir ne s'efface.",
  },
  {
    context_key: 'mascot_clicked',
    mood: 'happy',
    content:
      "Chouette, un visiteur curieux ! Posez-moi une question sur le Musée 2006–2046 ou générez une idée d'invention pour la Capsule Temporelle.",
  },
  {
    context_key: 'mascot_wakeup',
    mood: 'celebrating',
    content:
      "Archives temporelles synchronisées ! Lumi veille sur les souvenirs de 2006 à 2046 pour la 20ᵉ Nuit de l'Info !",
  },
  {
    context_key: 'challenge_success',
    mood: 'celebrating',
    content:
      "Souvenir sauvegardé ! Votre équipe stabilise la mémoire 2046 et gagne +35 XP !",
  },
  {
    context_key: 'challenge_fail',
    mood: 'alert',
    content:
      "Souvenir encore flou ! Pas de panique : utilisez mon bouton de correction ou tentez l'étape suivante.",
  },
  {
    context_key: 'defi_nuit_info',
    mood: 'celebrating',
    content:
      "Mission 20ᵉ édition : préserver les réussites de 2006 à 2046 dans un musée sobre, vivant et accessible à tous avant l'aube !",
  },
  {
    context_key: 'night_owl_easter_egg',
    mood: 'celebrating',
    content:
      "Archive secrète 2046 débloquée ! Les Nuitudiants qui veillent tard reçoivent le regard doré de Lumi.",
  },
];

export const DEFAULT_QUIZ_QUESTIONS: QuizQuestionItem[] = [
  {
    id: 'q1',
    category: 'Concours Lépine du futur',
    question:
      'Dans la Salle I (Savants fous & Concours Lépine 2006–2046), quel objet ingénieux permet de capter l’eau sans réseau électrique ?',
    options: [
      'Un serveur vidéo 8K refroidi au diesel',
      'Le condenseur de rosée solaire de poche',
      'Un écran publicitaire permanent',
    ],
    correctIndex: 1,
    explanation:
      'Exact ! Le condenseur de rosée solaire de poche (2034) illustre l’ingéniosité sobre du Concours Lépine du futur.',
    xpReward: 35,
    orderIndex: 1,
  },
  {
    id: 'q2',
    category: 'Collectifs passionnés',
    question:
      'Comment les collectifs passionnés de la Salle II ont-ils façonné le numérique entre 2006 et 2046 ?',
    options: [
      'Par des logiciels libres, Wikipédia citoyen et 20 éditions d’entraide à la Nuit de l’Info',
      'En fermant l’accès à toutes les connaissances publiques',
      'En supprimant toute documentation technique',
    ],
    correctIndex: 0,
    explanation:
      'Bravo ! Les communs ouverts et la solidarité des Nuitudiants ont bâti des outils durables et partagés.',
    xpReward: 35,
    orderIndex: 2,
  },
  {
    id: 'q3',
    category: 'Hasards heureux & Insolite',
    question:
      'Quelle découverte de la Salle IV est née d’un « accident génial » en laboratoire vers 2045 ?',
    options: [
      'La bio-luminescence urbaine sans électricité et les matériaux auto-cicatrisants',
      'Un format vidéo de 4 Go pour afficher un simple bouton',
      'Une clé secrète écrite en clair dans le navigateur',
    ],
    correctIndex: 0,
    explanation:
      'Parfait ! La sérendipité et les erreurs heureuses ont offert un éclairage vivant sans gaspillage énergétique.',
    xpReward: 35,
    orderIndex: 3,
  },
  {
    id: 'q4',
    category: 'Biomimétisme & Savoirs 2046',
    question:
      'Entre 2027 et 2046, comment les cités ont-elles allié sciences modernes et savoirs ancestraux réhabilités ?',
    options: [
      'En bétonnant tous les sols sans récupération d’eau',
      'Par des villes éponges, du refroidissement passif en terre crue et des matériaux auto-cicatrisants',
      'En supprimant toute végétation urbaine',
    ],
    correctIndex: 1,
    explanation:
      'Exact ! La symbiose de 2037–2046 réconcilie techniques millénaires sobres et biomimétisme open-source.',
    xpReward: 35,
    orderIndex: 4,
  },
  {
    id: 'q5',
    category: 'Accessibilité & Équipes engagées',
    question:
      'Dans la Salle III et dans ce musée, quelle démarche garantit que chaque visiteur puisse explorer les réussites 2006–2046 ?',
    options: [
      'Bloquer la navigation clavier et imposer un son fort en continu',
      'Allier sobriété (SVG léger), traduction multilingue FR/EN/AR, navigation clavier et contrôle de la mascotte',
      'Supprimer les contrastes et cacher les labels des formulaires',
    ],
    correctIndex: 1,
    explanation:
      'Bravo ! L’inclusion universelle, le mode discret/muet et le SVG frugal rendent le musée durable et accessible à tous.',
    xpReward: 35,
    orderIndex: 5,
  },
];

const VALID_MOODS = new Set<MascotMood>([
  'idle',
  'happy',
  'thinking',
  'alert',
  'celebrating',
  'sleeping',
]);

function parseOptions(raw: Json): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is string => typeof item === 'string');
}

/**
 * Récupère les dialogues et questions depuis Supabase si configuré,
 * sinon retourne les données locales par défaut sans bloquer ni lever d'erreur.
 */
export async function fetchMascotContent(): Promise<MascotContentResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      dialogues: DEFAULT_DIALOGUES,
      questions: DEFAULT_QUIZ_QUESTIONS,
      connected: false,
    };
  }

  try {
    const [dialoguesRes, questionsRes] = await Promise.all([
      client
        .from('mascot_dialogues')
        .select('context_key, mood, content')
        .order('created_at', { ascending: true }),
      client
        .from('quiz_questions')
        .select(
          'id, category, question, options, correct_index, explanation, xp_reward, order_index'
        )
        .order('order_index', { ascending: true }),
    ]);

    if (dialoguesRes.error || questionsRes.error) {
      return {
        dialogues: DEFAULT_DIALOGUES,
        questions: DEFAULT_QUIZ_QUESTIONS,
        connected: false,
      };
    }

    const remoteDialogues: MascotDialogueItem[] = (dialoguesRes.data ?? [])
      .filter((row) => row.context_key && row.content)
      .map((row) => ({
        context_key: row.context_key,
        mood: VALID_MOODS.has(row.mood) ? row.mood : 'idle',
        content: row.content,
      }));

    const remoteQuestions: QuizQuestionItem[] = (questionsRes.data ?? [])
      .map((row) => {
        const options = parseOptions(row.options);
        if (!row.question || options.length === 0) return null;
        return {
          id: row.id,
          category: row.category,
          question: row.question,
          options,
          correctIndex: row.correct_index,
          explanation: row.explanation,
          xpReward: row.xp_reward,
          orderIndex: row.order_index,
        };
      })
      .filter((item): item is QuizQuestionItem => item !== null);

    return {
      dialogues: remoteDialogues.length > 0 ? remoteDialogues : DEFAULT_DIALOGUES,
      questions:
        remoteQuestions.length > 0 ? remoteQuestions : DEFAULT_QUIZ_QUESTIONS,
      connected: true,
    };
  } catch {
    return {
      dialogues: DEFAULT_DIALOGUES,
      questions: DEFAULT_QUIZ_QUESTIONS,
      connected: false,
    };
  }
}

let syncTimer: ReturnType<typeof setTimeout> | null = null;
let pendingSync: {
  sessionId: string;
  xp: number;
  level: number;
  interactions: number;
} | null = null;

/**
 * Synchronise la progression utilisateur en arrière-plan (debounced)
 * sans jamais ralentir l'interface ni émettre d'erreur console.
 */
export function syncUserProgress(
  sessionId: string,
  xp: number,
  level: number,
  interactions: number
): void {
  const client = getSupabaseClient();
  if (!client || !sessionId) return;

  pendingSync = { sessionId, xp, level, interactions };

  if (syncTimer !== null) {
    clearTimeout(syncTimer);
  }

  syncTimer = setTimeout(() => {
    const payload = pendingSync;
    pendingSync = null;
    syncTimer = null;
    if (!payload) return;

    void (async () => {
      try {
        await client.from('user_progress').upsert(
          {
            session_id: payload.sessionId,
            xp: payload.xp,
            level: payload.level,
            interactions_count: payload.interactions,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'session_id' }
        );
      } catch {
        // Fallback local garanti : aucune erreur remontée à l'UI
      }
    })();
  }, 600);
}

/**
 * Récupère le Top 5 des scores (xp, level) si Supabase est actif.
 */
export async function fetchTopLeaderboard(): Promise<LeaderboardEntry[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  try {
    const { data, error } = await client
      .from('user_progress')
      .select('session_id, xp, level, interactions_count, updated_at')
      .order('xp', { ascending: false })
      .order('updated_at', { ascending: true })
      .limit(5);

    if (error || !data) return [];
    return data;
  } catch {
    return [];
  }
}

/**
 * Enregistre une soumission « Diagnostic & Inscription Éco-Code » dans Supabase
 * si configuré, sans jamais bloquer ou lever d'erreur en mode démo local.
 */
export async function submitEcoRegistration(
  payload: EcoRegistrationPayload
): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client || !payload.sessionId) return false;

  try {
    const { error } = await client.from('eco_registrations').insert({
      session_id: payload.sessionId,
      project_name: payload.projectName,
      contact_email: payload.email,
      sobriety_goal: payload.goal,
    });
    return !error;
  } catch {
    return false;
  }
}
