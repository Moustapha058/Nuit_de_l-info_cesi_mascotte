import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type MascotMood =
  | 'idle'
  | 'happy'
  | 'thinking'
  | 'alert'
  | 'celebrating'
  | 'sleeping';

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type MascotDialogueRow = {
  id: string;
  context_key: string;
  mood: MascotMood;
  content: string;
  created_at: string;
};

export type QuizQuestionRow = {
  id: string;
  category: string;
  question: string;
  options: Json;
  correct_index: number;
  explanation: string;
  xp_reward: number;
  order_index: number;
};

export type UserProgressRow = {
  id: string;
  session_id: string;
  xp: number;
  level: number;
  interactions_count: number;
  updated_at: string;
};

export type EcoRegistrationRow = {
  id: string;
  session_id: string;
  project_name: string;
  contact_email: string;
  sobriety_goal: string;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      mascot_dialogues: {
        Row: MascotDialogueRow;
        Insert: {
          id?: string;
          context_key: string;
          mood?: MascotMood;
          content: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          context_key?: string;
          mood?: MascotMood;
          content?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      quiz_questions: {
        Row: QuizQuestionRow;
        Insert: {
          id?: string;
          category: string;
          question: string;
          options: Json;
          correct_index: number;
          explanation: string;
          xp_reward?: number;
          order_index: number;
        };
        Update: {
          id?: string;
          category?: string;
          question?: string;
          options?: Json;
          correct_index?: number;
          explanation?: string;
          xp_reward?: number;
          order_index?: number;
        };
        Relationships: [];
      };
      user_progress: {
        Row: UserProgressRow;
        Insert: {
          id?: string;
          session_id: string;
          xp?: number;
          level?: number;
          interactions_count?: number;
          updated_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          xp?: number;
          level?: number;
          interactions_count?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      eco_registrations: {
        Row: EcoRegistrationRow;
        Insert: {
          id?: string;
          session_id: string;
          project_name: string;
          contact_email: string;
          sobriety_goal: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          project_name?: string;
          contact_email?: string;
          sobriety_goal?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
const rawAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';

const isPlaceholderUrl =
  !rawUrl ||
  rawUrl.includes('votre-projet') ||
  rawUrl.includes('your-project') ||
  (!rawUrl.startsWith('https://') && !rawUrl.startsWith('http://'));

const isPlaceholderKey =
  !rawAnonKey ||
  rawAnonKey.includes('votre-cle') ||
  rawAnonKey.includes('your-anon-key');

/** Indique si les variables d'environnement Supabase sont présentes et valides. */
export const isSupabaseConfigured: boolean = !isPlaceholderUrl && !isPlaceholderKey;

let browserClient: SupabaseClient<Database> | null = null;

/** Retourne le client Supabase singleton ou `null` en mode démo local. */
export function getSupabaseClient(): SupabaseClient<Database> | null {
  if (!isSupabaseConfigured) {
    return null;
  }

  if (!browserClient) {
    try {
      browserClient = createClient<Database>(rawUrl, rawAnonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });
    } catch {
      return null;
    }
  }

  return browserClient;
}

export const supabase: SupabaseClient<Database> | null = getSupabaseClient();
