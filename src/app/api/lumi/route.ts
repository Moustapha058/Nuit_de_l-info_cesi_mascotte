import { NextRequest, NextResponse } from 'next/server';

type SupportedLanguage = 'fr' | 'en' | 'ar';
type RequestMode = 'chat' | 'invention' | 'form_help';
type AiProvider = 'gemini' | 'groq' | 'openai';

interface LumiRequestBody {
  mode?: RequestMode;
  language?: SupportedLanguage;
  section?: string;
  intrusionLevel?: string;
  message?: string;
  formError?: string;
}

interface InventionIdea {
  projectName: string;
  goal:
    | 'savants-lepine'
    | 'collectifs-passionnes'
    | 'equipes-engagees'
    | 'hasard-insolite';
}

const VALID_GOALS = new Set<InventionIdea['goal']>([
  'savants-lepine',
  'collectifs-passionnes',
  'equipes-engagees',
  'hasard-insolite',
]);

const PLACEHOLDER_KEYS = new Set([
  'votre_cle_api_ici',
  'your_api_key_here',
  'your-api-key',
  'changeme',
]);

function readServerKey(envName: string): string | null {
  const raw = process.env[envName]?.trim() ?? '';
  if (!raw || PLACEHOLDER_KEYS.has(raw.toLowerCase())) {
    return null;
  }
  return raw;
}

function getAvailableProvider(): { provider: AiProvider; apiKey: string } | null {
  const geminiKey = readServerKey('GEMINI_API_KEY');
  if (geminiKey) return { provider: 'gemini', apiKey: geminiKey };

  const groqKey = readServerKey('GROQ_API_KEY');
  if (groqKey) return { provider: 'groq', apiKey: groqKey };

  const openaiKey = readServerKey('OPENAI_API_KEY');
  if (openaiKey) return { provider: 'openai', apiKey: openaiKey };

  return null;
}

function sanitizeText(input: unknown, maxLen = 360): string {
  if (typeof input !== 'string') return '';
  return input.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function mapSectionLabel(section: string): string {
  switch (section) {
    case 'moods':
    case 'salles':
      return 'salles (Les 4 Salles Thématiques, Expositions Permanentes/Éphémères & Collections Insolites 2006–2046)';
    case 'challenge':
      return 'challenge (Parcours « Sauver les Souvenirs du Futur 2006–2046 »)';
    case 'eco-form':
      return 'eco-form (Capsule Temporelle « Ajouter une Réussite au Musée 2006–2046 »)';
    case 'a-propos':
      return 'a-propos (Crédits Nuit de l’Info 2026 & Éco-conception)';
    default:
      return 'hero (Hall d’Accueil & Récit temporel 2006–2046)';
  }
}

function buildSystemPrompt(params: {
  language: SupportedLanguage;
  section: string;
  intrusionLevel: string;
  mode: RequestMode;
}): string {
  const langName =
    params.language === 'en'
      ? 'English (en)'
      : params.language === 'ar'
        ? 'Arabic (ar)'
        : 'French (fr)';

  const clippyRule =
    params.intrusionLevel === 'clippy'
      ? params.language === 'en'
        ? 'Clippy parody mode is ACTIVE: start with a playful 90s assistant phrasing like "It looks like you are trying to..." while staying genuinely helpful.'
        : params.language === 'ar'
          ? 'وضع كليبي الساخر نشط: ابدأ بعبارة مرحة مثل «يبدو أنك تحاول...» مع الحفاظ على فائدة الإجابة.'
          : 'Le Mode Clippy parodique est ACTIF : commence avec un clin d’œil rétro façon trombone des années 90 (« On dirait que vous essayez de... ») tout en restant vraiment utile.'
      : '';

  const museumKnowledge = [
    'Contexte officiel (20ᵉ édition Nuit de l’Info 2026 — Défi CESI Arras) :',
    '- Récit : après 20 ans de sujets et défis (2006–2026), un prompt hasardeux nous a projetés en 2046. Malgré des crises, l’Humanité a trouvé comment vivre et innover intelligemment. Revenus juste avant la 20ᵉ édition, nos souvenirs du futur s’effacent déjà : ce musée sauvegarde d’urgence ce qui a été vu entre 2006 et 2046 pour guider les Nuitudiants.',
    '- Les 4 Salles du Musée : (1) Savants un peu fous & Inventions du Concours Lépine (condenseur de rosée solaire de poche, tuile végétale dépolluante, clavier mécanique auto-alimenté) ; (2) Collectifs passionnés & Communs Ouverts (logiciels libres, Wikipédia citoyen, entraide et 20 éditions de Nuit de l’Info) ; (3) Équipes engagées : Climat, Solidarité & Accessibilité (micro-réseaux locaux, prothèses open-source imprimables, traduction universelle instantanée) ; (4) Hasards heureux & Collections Insolites (matériaux auto-cicatrisants nés d’une erreur de labo, bio-luminescence urbaine sans électricité).',
    '- Types d’expositions : Exposition Permanente, Exposition Éphémère (Souvenir fragile 2046), Collection Insolite.',
  ].join('\n');

  const basePersona = [
    'Tu es Lumi, la chouette Conservatrice et Guide du "Musée des Réussites de l’Humanité (2006–2046)" pour la 20ᵉ Nuit de l’Info 2026.',
    museumKnowledge,
    `Langue obligatoire de réponse : ${langName}. Réponds exclusivement dans cette langue.`,
    `Position actuelle du visiteur : section = ${mapSectionLabel(params.section)}, niveau d'intrusion = ${params.intrusionLevel}.`,
    'Sobriété numérique stricte : réponds de façon courte, utile, bienveillante et frugale (maximum 2 à 3 phrases courtes, sans blabla).',
    clippyRule,
  ]
    .filter(Boolean)
    .join('\n');

  if (params.mode === 'invention') {
    return `${basePersona}
Tâche spéciale : invente une réussite, invention ou découverte inspirante entre 2006 et 2046 digne d'entrer dans la Capsule Temporelle du Musée.
Réponds STRICTEMENT en JSON valide (sans markdown) sous la forme :
{"projectName":"Nom court (3 à 6 mots)","goal":"savants-lepine","reply":"Histoire enthousiaste de cette réussite en 1 à 2 phrases courtes."}
La valeur de "goal" doit être exactement l'une de : "savants-lepine", "collectifs-passionnes", "equipes-engagees", "hasard-insolite".`;
  }

  if (params.mode === 'form_help') {
    return `${basePersona}
Tâche : le visiteur rencontre une erreur de validation dans la Capsule Temporelle (#eco-form). Donne un conseil concret et rassurant en 1 à 2 phrases courtes pour l'aider à consigner sa réussite (en rappelant le bouton de correction automatique).`;
  }

  return basePersona;
}

async function callGemini(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number
): Promise<string | null> {
  const models = ['gemini-2.0-flash', 'gemini-1.5-flash'];
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(8000),
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemPrompt }],
            },
            contents: [
              {
                role: 'user',
                parts: [{ text: userPrompt }],
              },
            ],
            generationConfig: {
              maxOutputTokens: maxTokens,
              temperature: 0.65,
            },
          }),
        }
      );

      if (!res.ok) continue;
      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const text = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim();
      if (text) return text;
    } catch {
      // Passe silencieusement au modèle suivant ou au fallback
    }
  }
  return null;
}

async function callOpenAiCompatible(
  url: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number
): Promise<string | null> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        temperature: 0.65,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch {
    return null;
  }
}

function parseInventionPayload(
  rawText: string
): { reply: string; invention: InventionIdea } | null {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;

  try {
    const parsed = JSON.parse(jsonMatch[0]) as {
      projectName?: unknown;
      goal?: unknown;
      reply?: unknown;
    };
    const projectName = sanitizeText(parsed.projectName, 60);
    const reply = sanitizeText(parsed.reply, 260);
    const rawGoal = sanitizeText(parsed.goal, 40) as InventionIdea['goal'];
    const goal = VALID_GOALS.has(rawGoal) ? rawGoal : 'savants-lepine';

    if (projectName.length < 3 || !reply) return null;
    return {
      reply,
      invention: { projectName, goal },
    };
  } catch {
    return null;
  }
}

export async function GET() {
  const active = getAvailableProvider();
  return NextResponse.json({
    available: Boolean(active),
    provider: active?.provider ?? null,
  });
}

export async function POST(req: NextRequest) {
  let body: LumiRequestBody = {};
  try {
    body = (await req.json()) as LumiRequestBody;
  } catch {
    return NextResponse.json({ reply: null, fallback: true }, { status: 200 });
  }

  const language: SupportedLanguage =
    body.language === 'en' || body.language === 'ar' ? body.language : 'fr';
  const mode: RequestMode =
    body.mode === 'invention' || body.mode === 'form_help' ? body.mode : 'chat';
  const section = sanitizeText(body.section, 40) || 'hero';
  const intrusionLevel = sanitizeText(body.intrusionLevel, 24) || 'balanced';
  const userMessage = sanitizeText(body.message, 360);
  const formError = sanitizeText(body.formError, 240);

  const active = getAvailableProvider();
  if (!active) {
    return NextResponse.json(
      { reply: null, fallback: true, provider: null },
      { status: 200 }
    );
  }

  const systemPrompt = buildSystemPrompt({
    language,
    section,
    intrusionLevel,
    mode,
  });

  const userPrompt =
    mode === 'invention'
      ? `Propose une réussite ou invention inspirante (2006–2046) pour la Capsule Temporelle du Musée (langue: ${language}).`
      : mode === 'form_help'
        ? `Erreur de validation sur la Capsule Temporelle (#eco-form) : ${formError || 'champ incomplet'}. Aide le visiteur brièvement.`
        : userMessage || `Présente brièvement la section ${section} du Musée des Réussites 2006–2046.`;

  const maxTokens = mode === 'invention' ? 200 : 160;
  let rawReply: string | null = null;

  if (active.provider === 'gemini') {
    rawReply = await callGemini(active.apiKey, systemPrompt, userPrompt, maxTokens);
  } else if (active.provider === 'groq') {
    rawReply = await callOpenAiCompatible(
      'https://api.groq.com/openai/v1/chat/completions',
      active.apiKey,
      'llama-3.1-8b-instant',
      systemPrompt,
      userPrompt,
      maxTokens
    );
  } else {
    rawReply = await callOpenAiCompatible(
      'https://api.openai.com/v1/chat/completions',
      active.apiKey,
      'gpt-4o-mini',
      systemPrompt,
      userPrompt,
      maxTokens
    );
  }

  if (!rawReply) {
    return NextResponse.json(
      { reply: null, fallback: true, provider: null },
      { status: 200 }
    );
  }

  if (mode === 'invention') {
    const parsed = parseInventionPayload(rawReply);
    if (!parsed) {
      return NextResponse.json(
        { reply: null, fallback: true, provider: null },
        { status: 200 }
      );
    }
    return NextResponse.json({
      reply: parsed.reply,
      invention: parsed.invention,
      fallback: false,
      provider: active.provider,
    });
  }

  return NextResponse.json({
    reply: sanitizeText(rawReply, 420),
    fallback: false,
    provider: active.provider,
  });
}
