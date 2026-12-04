# Lumi — Compagnon Interactif | Nuit de l'Info 2026 (CESI Arras)

Compagnon vectoriel 100 % SVG, accessible et multilingue (`FR`, `EN`, `AR`) conçu pour le défi **« Compagnons d'interface d'antan »** autour du *Musée des Réussites de l'Humanité (2006–2046)*.

## Démarrage rapide

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Activer l'API IA de Lumi (en local et sur Vercel)

L'endpoint serveur [`src/app/api/lumi/route.ts`](src/app/api/lumi/route.ts) (`POST /api/lumi`) propulse Lumi en mode **IA Connectée** tout en conservant un **Mode Local** de secours automatique si aucune clé n'est configurée ou en cas de quota dépassé (`{ reply: null, fallback: true }`, statut `200`).

### 1. En local (`.env.local`)

1. Copiez `.env.example` vers `.env.local` :
   ```bash
   cp .env.example .env.local
   ```
2. Ajoutez votre clé API côté serveur (jamais préfixée par `NEXT_PUBLIC_`) :
   ```env
   GEMINI_API_KEY=votre_cle_api_ici
   ```
   *(L'API accepte également `GROQ_API_KEY` ou `OPENAI_API_KEY` en repli serveur si `GEMINI_API_KEY` n'est pas définie.)*
3. Redémarrez le serveur Next.js (`npm run dev`). Lumi affiche automatiquement le badge **IA Connectée**.

### 2. Sur Vercel

1. Ouvrez votre projet dans le tableau de bord Vercel → **Settings** → **Environment Variables**.
2. Ajoutez la variable `GEMINI_API_KEY` (sans préfixe `NEXT_PUBLIC_`) pour les environnements *Production*, *Preview* et *Development*.
3. Redéployez le projet : la route `POST /api/lumi` lit `process.env.GEMINI_API_KEY` uniquement côté serveur sans jamais exposer la clé au navigateur.

## Démarche de sobriété numérique & limitation de tokens

- **Réponses frugales :** le prompt système impose des réponses courtes (2 à 3 phrases maximum) et plafonne la génération côté serveur (`maxOutputTokens` / `max_tokens` à `160` pour le chat et `200` pour les idées d'inventions 2046).
- **Zéro SDK lourd :** les appels utilisent `fetch` natif avec un timeout de `8 s` (`AbortSignal.timeout`), évitant d'alourdir le bundle serveur ou client.
- **Fallback local zéro-requête externe :** en l'absence de clé API, la route renvoie immédiatement un fallback propre pour utiliser les réponses contextuelles et idées 2046 embarquées localement.
- **Interface légère :** mascotte 100 % SVG animée, sons synthétisés par Web Audio API (aucun fichier audio externe) et respect strict de `prefers-reduced-motion`.
