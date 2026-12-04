-- ============================================================================
-- Nuit de l'Info 2026 — Schéma Supabase minimal pour Lumi
-- À exécuter dans le SQL Editor de votre projet Supabase.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Dialogues contextuels de Lumi (éditables à chaud sans redéploiement)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.mascot_dialogues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  context_key TEXT NOT NULL UNIQUE,
  mood TEXT NOT NULL DEFAULT 'idle'
    CHECK (mood IN ('idle', 'happy', 'thinking', 'alert', 'celebrating', 'sleeping')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. Questions du Mini-Défi (adaptables selon le sujet officiel)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quiz_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  question TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_index INTEGER NOT NULL CHECK (correct_index >= 0),
  explanation TEXT NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 35 CHECK (xp_reward >= 0),
  order_index INTEGER NOT NULL UNIQUE CHECK (order_index >= 1)
);

CREATE INDEX IF NOT EXISTS idx_quiz_questions_order
  ON public.quiz_questions (order_index ASC);

-- ----------------------------------------------------------------------------
-- 3. Progression utilisateur & classement Top 5
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL UNIQUE,
  xp INTEGER NOT NULL DEFAULT 0 CHECK (xp >= 0),
  level INTEGER NOT NULL DEFAULT 1 CHECK (level >= 1),
  interactions_count INTEGER NOT NULL DEFAULT 0 CHECK (interactions_count >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_progress_leaderboard
  ON public.user_progress (xp DESC, updated_at ASC);

-- ----------------------------------------------------------------------------
-- 4. Diagnostic & Inscription Éco-Code
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.eco_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  project_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  sobriety_goal TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.eco_registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public insert eco_registrations" ON public.eco_registrations;
CREATE POLICY "Public insert eco_registrations"
  ON public.eco_registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- ----------------------------------------------------------------------------
-- Row Level Security (RLS) — Politiques MVP publiques
-- ----------------------------------------------------------------------------
ALTER TABLE public.mascot_dialogues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read mascot_dialogues" ON public.mascot_dialogues;
CREATE POLICY "Public read mascot_dialogues"
  ON public.mascot_dialogues
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read quiz_questions" ON public.quiz_questions;
CREATE POLICY "Public read quiz_questions"
  ON public.quiz_questions
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read user_progress" ON public.user_progress;
CREATE POLICY "Public read user_progress"
  ON public.user_progress
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert user_progress" ON public.user_progress;
CREATE POLICY "Public insert user_progress"
  ON public.user_progress
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public update user_progress" ON public.user_progress;
CREATE POLICY "Public update user_progress"
  ON public.user_progress
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- ----------------------------------------------------------------------------
-- Seed initial : dialogues de Lumi + 4 questions du Mini-Défi
-- ----------------------------------------------------------------------------
INSERT INTO public.mascot_dialogues (context_key, mood, content)
VALUES
  (
    'welcome',
    'happy',
    'Salut la team ! Je suis Lumi, votre copilote pour la Nuit de l''Info 2026. Prêts à coder jusqu''à l''aube ?'
  ),
  (
    'section_hero',
    'happy',
    'Bienvenue sur le QG Nuit de l''Info 2026 ! Scrollez pour me voir réagir selon chaque section.'
  ),
  (
    'section_moods',
    'thinking',
    'Laboratoire d''humeurs détecté ! Cliquez sur une émotion pour voir comment mon SVG et mon aura s''adaptent.'
  ),
  (
    'section_challenge',
    'alert',
    'Alerte Défi ! Répondez au quiz Nuit de l''Info pour gagner de l''XP et me faire monter de niveau.'
  ),
  (
    'section_architecture',
    'thinking',
    'Section Architecture : Zustand pilote mon état, Framer Motion anime mon corps, et Supabase trace mes exploits.'
  ),
  (
    'mascot_clicked',
    'happy',
    'Héhé, ça chatouille ! Besoin d''une astuce de dev ou d''un mini-quiz pour booster notre XP ?'
  ),
  (
    'mascot_wakeup',
    'celebrating',
    'Systèmes optiques calibrés ! Lumi est 100% opérationnel pour la Nuit de l''Info 2026 !'
  ),
  (
    'challenge_success',
    'celebrating',
    'Bravo ! Réponse validée ! Votre équipe empoche un bonus d''XP bien mérité !'
  ),
  (
    'challenge_fail',
    'alert',
    'Raté pour celle-ci ! Mais chaque erreur est un bug résolu en puissance. Essayez la suivante !'
  ),
  (
    'defi_nuit_info',
    'celebrating',
    'Mission Nuit de l''Info : créez une expérience mémorable, accessible, sobre et pleine de vie avant 8h00 !'
  ),
  (
    'night_owl_easter_egg',
    'celebrating',
    'Easter egg nocturne ! Les équipes qui veillent après minuit débloquent le regard d''or de Lumi.'
  )
ON CONFLICT (context_key) DO NOTHING;

INSERT INTO public.quiz_questions (
  category,
  question,
  options,
  correct_index,
  explanation,
  xp_reward,
  order_index
)
VALUES
  (
    'Éco-conception',
    'Pourquoi Lumi est-il dessiné en SVG vectoriel animé plutôt qu''en vidéo MP4 ou Lottie lourd ?',
    '["Parce que le SVG ne fonctionne que sur Chrome", "Pour un poids minuscule, une netteté infinie et une consommation CPU minimale", "Pour empêcher les interactions au clic"]'::jsonb,
    1,
    'Exact ! Un SVG animé pèse quelques Ko et s''adapte à tous les DPI.',
    35,
    1
  ),
  (
    'Architecture Zustand',
    'Quel est l''avantage principal d''un store Zustand global pour piloter la mascotte ?',
    '["N''importe quel composant peut déclencher une réaction sans prop-drilling", "Il remplace complètement la base de données PostgreSQL", "Il oblige à recharger la page à chaque changement d''humeur"]'::jsonb,
    0,
    'Bravo ! Zustand relie sections, quiz et widget flottant dans le même état.',
    35,
    2
  ),
  (
    'Sécurité Supabase',
    'Comment l''application évite-t-elle de crasher si .env.local n''est pas encore configuré ?',
    '["En désactivant le rendu côté client", "Via un garde-fou dans supabase.ts qui bascule proprement en mode démo local", "En mettant les clés secrètes en dur dans le code source"]'::jsonb,
    1,
    'Parfait ! Sans clés valides, le client reste en mode démo et l''XP locale continue.',
    35,
    3
  ),
  (
    'Nuit de l''Info 2026',
    'Quelle bonne pratique améliore l''expérience d''une mascotte persistante ?',
    '["Bloquer tout l''écran avec une modale impossible à fermer", "Offrir un mode discret, une réduction de bulle et des réactions contextuelles", "Jouer un son très fort toutes les 5 secondes"]'::jsonb,
    1,
    'Lumi accompagne : mute, Échap, clic extérieur, et des phrases liées à la section.',
    35,
    4
  )
ON CONFLICT (order_index) DO NOTHING;
