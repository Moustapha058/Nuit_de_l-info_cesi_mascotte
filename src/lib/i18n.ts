import type { MascotMood } from '@/lib/supabase';

export type Language = 'fr' | 'en' | 'ar';
export type IntrusionLevel = 'muted' | 'discreet' | 'balanced' | 'chatty' | 'clippy';
export type ExhibitionType = 'permanent' | 'ephemeral' | 'curiosity';
export type MuseumRoomId = 'salle-1' | 'salle-2' | 'salle-3' | 'salle-4';
export type TimelineEraId = '2006-2015' | '2016-2026' | '2027-2036' | '2037-2046';

export interface TimelineEraItem {
  id: TimelineEraId;
  period: string;
  milestoneYear: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  lumiNote: string;
}

export interface MuseumExhibitItem {
  id: string;
  inventoryCode: string;
  roomId: MuseumRoomId;
  exhibitionType: ExhibitionType;
  year: string;
  origin: string;
  title: string;
  summary: string;
  impact: string;
  lumiStory: string;
  mood: MascotMood;
}
export type MascotActionId =
  | 'goto_moods'
  | 'goto_challenge'
  | 'goto_hero'
  | 'goto_about'
  | 'wake_up'
  | 'enable_discreet'
  | 'fix_challenge_error'
  | 'next_challenge_step'
  | 'view_challenge_recap'
  | 'open_flash_quiz'
  | 'fix_eco_field'
  | 'fix_eco_form'
  | 'fill_archive_example'
  | 'goto_eco_form';

export const LANGUAGES: readonly {
  code: Language;
  shortLabel: string;
  nativeName: string;
}[] = [
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'ar', shortLabel: 'AR', nativeName: 'العربية' },
];

export interface LocalizedQuizQuestion {
  orderIndex: number;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
}

export interface LocalizedWidgetQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LocalizedMoodInfo {
  label: string;
  badgeLabel: string;
  avatarLabel: string;
  description: string;
  sampleMessage: string;
}

export interface TranslationSchema {
  dir: 'ltr' | 'rtl';
  meta: {
    title: string;
  };
  lumi: {
    name: string;
    initialMessage: string;
    languageChanged: string;
    mutedMessage: string;
    unmutedMessage: string;
    levelUp: (level: number, xp: number) => string;
    fallbackEvent: (eventName: string) => string;
    tips: string[];
    sectionHelp: Record<string, string>;
    events: Record<string, string>;
    clippyEvents: Record<string, string>;
    intrusionChanged: Record<IntrusionLevel, string>;
    formErrorSay: string;
    formErrorClippySay: string;
    formFilledSay: string;
    challengeErrorTargetedSay: (explanation: string) => string;
    challengeFixedSay: (explanation: string) => string;
    positionResetSay: string;
    positionLockedSay: string;
    positionUnlockedSay: string;
    proactiveCheckIn: string;
    proactiveYesButton: string;
    proactiveNoButton: string;
    proactiveGuideReply: string;
    ecoFormErrorSay: (issues: string[]) => string;
    ecoFormErrorClippySay: (issues: string[]) => string;
    ecoFieldFixedSay: (fieldLabel: string) => string;
    ecoFormFixedSay: string;
    ecoFormSuccessSay: (projectName: string) => string;
  };
  intrusion: Record<
    IntrusionLevel,
    {
      label: string;
      shortLabel: string;
      description: string;
    }
  >;
  actionButtons: Record<MascotActionId, string>;
  avatar: {
    ariaLabel: (moodLabel: string) => string;
  };
  moods: Record<MascotMood, LocalizedMoodInfo>;
  header: {
    brandTitlePrefix: string;
    brandTitleYear: string;
    brandSubtitle: string;
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    nav: {
      hero: string;
      timeline: string;
      moods: string;
      challenge: string;
      about: string;
    };
    languageLabel: string;
    dbConnected: string;
    dbDemo: string;
    levelShort: (level: number) => string;
    openMenu: string;
    closeMenu: string;
    readingProgressAria: string;
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitle: string;
    wakeUpButton: string;
    challengeButton: string;
    resetXpButton: string;
    stats: {
      mood: string;
      section: string;
      totalXp: string;
      interactions: string;
    };
    liveScenePill: string;
    levelLabel: (level: number) => string;
    sceneHint: string;
    temporalMemoryLabel: string;
    temporalMemoryHint: string;
    temporalPromptStory: string;
    narrativeQuote: string;
    keyFigures: Array<{
      value: string;
      label: string;
      detail: string;
    }>;
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepNodes: string[];
    eraPrefix: string;
    highlightsHeading: string;
    listenButton: string;
    savedBadge: string;
    eras: TimelineEraItem[];
  };
  moodLab: {
    eyebrow: string;
    title: string;
    subtitle: string;
    easterEggButton: string;
    activeBadge: string;
    xpBadge: string;
    quote: (text: string) => string;






    filterLabel: string;
    filters: Record<'all' | ExhibitionType, string>;
    filterReplies: Record<'all' | ExhibitionType, string>;
    roomAllLabel: string;
    exhibitCount: (count: number) => string;
    roomReplies: Record<'all' | MuseumRoomId, string>;
    exhibitionBadges: Record<ExhibitionType, string>;
    cartelLabels: {
      inventory: string;
      year: string;
      origin: string;
      status: string;
      impact: string;
    };
    listenLumiButton: string;
    rooms: Array<{
      id: MuseumRoomId;
      code: string;
      title: string;
      origin: string;
    }>;
    exhibits: MuseumExhibitItem[];
    savedExhibitBadge: string;
    exploreExhibitBadge: string;
    expressionsTitle: string;
    expressionsSubtitle: string;
  };
  challenge: {
    eyebrow: string;
    title: string;
    subtitle: string;
    progressAria: string;
    scoreStatus: (count: number) => string;
    questionHeader: (index: number, category: string) => string;
    answersAria: string;
    seeRecap: string;
    nextQuestion: string;
    recapItemPrefix: (index: number) => string;
    bonusClaimed: string;
    claimBonus: string;
    replay: string;
    correctFeedbackSay: (explanation: string) => string;
    recapSay: (correct: number, total: number, rankTitle: string) => string;
    bonusSay: (correct: number, total: number, rankTitle: string) => string;
    resetSay: (total: number) => string;
    ranks: {
      perfect: { title: string; detail: string };
      high: { title: string; detail: string };
      mid: { title: string; detail: string };
      starter: { title: string; detail: string };
    };
    questions: LocalizedQuizQuestion[];
  };
  ecoForm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    projectLabel: string;
    projectPlaceholder: string;
    projectErrorEmpty: string;
    projectErrorShort: string;
    projectIssueName: string;
    projectSample: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailErrorEmpty: string;
    emailErrorInvalid: string;
    emailIssueName: string;
    emailSample: string;
    goalLabel: string;
    goalPlaceholder: string;
    goalErrorEmpty: string;
    goalIssueName: string;
    goals: { value: string; label: string }[];
    submitButton: string;
    submittedTitle: string;
    submittedSubtitle: string;
    savedCloudLabel: string;
    resetForm: string;
    galleryTitle: string;
    gallerySubtitle: string;
    galleryVisitorBadge: string;
    galleryCuratorBadge: string;
    sampleGallery: Array<{
      projectName: string;
      goal: string;
      note: string;
      contributor: string;
      year: string;
    }>;
  };
  footer: {
    brandTitle: string;
    description: string;
    quickNavHeading: string;
    quickLinks: {
      hero: string;
      timeline: string;
      moods: string;
      challenge: string;
    };
    wakeTalkButton: string;
    teamHeading: string;
    teamNote: string;
    teamCredits: string;
    ecoBadge: string;
    backToTop: string;
    copyright: string;
    tagline: string;
  };
  widget: {
    asideAria: string;
    levelUnlocked: (level: number) => string;
    muteTitle: string;
    unmuteTitle: string;
    muteAria: string;
    unmuteAria: string;
    collapseTitle: string;
    collapseAria: string;
    collapseLabel: string;
    completeTypingAria: string;
    messageAria: string;
    flashQuizTitle: string;
    closeQuiz: string;
    quizProgressAria: string;
    quizPerfect: string;
    quizGoodTry: string;
    replayQuiz: string;
    seeScore: string;
    nextQuestion: string;
    actions: {
      help: string;
      challenge: string;
      tip: string;
      quiz: string;
    };
    quizStartSay: string;
    quizCorrectSay: (explanation: string) => string;
    quizWrongSay: (explanation: string) => string;
    quizFinishedSay: (score: number, total: number) => string;
    quizReplaySay: string;
    xpProgressAria: string;
    dockCollapseAria: string;
    dockOpenAria: (level: number, unread: boolean) => string;
    settingsTitle: string;
    settingsAria: string;
    backToChat: string;
    silenceOneClick: string;
    silenceOneClickAria: string;
    intrusionLabel: string;
    reducedMotionLabel: string;
    reducedMotionHint: string;
    lockPositionLabel: string;
    lockPositionHint: string;
    resetPositionButton: string;
    dragHandleAria: string;
    dragHint: string;
    keyboardShortcut: string;
    lockedBadge: string;
    dodgedStatus: string;
    clippyBanner: string;
    languageLabel: string;
    ai: {
      questionPlaceholder: string;
      sendAria: string;
      inventionButton: string;
      thinkingLabel: string;
      modeConnected: string;
      modeLocal: string;
      localChatReplies: string[];
      localInventions: Array<{
        projectName: string;
        goal: string;
        reply: string;
      }>;
    };
    quizBank: LocalizedWidgetQuizQuestion[];
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    dir: 'ltr',
    meta: {
      title: "Lumi — Musée des Réussites de l'Humanité (2006–2046) | Nuit de l'Info 2026",
    },
    lumi: {
      name: 'Lumi',
      initialMessage:
        "Bienvenue au Musée des Réussites de l'Humanité (2006–2046) ! Nos souvenirs du futur s'effacent déjà : explorons les 4 salles ensemble !",
      languageChanged:
        "Français activé ! Lumi est prête à sauvegarder avec vous les souvenirs de 2006 à 2046 !",
      mutedMessage:
        'Mode discret et muet activé. Je reste dans mon coin sans vous interrompre.',
      unmutedMessage:
        "Son et mode interactif réactivés ! Je suis de nouveau à l'écoute.",
      levelUp: (level, xp) =>
        `MÉMOIRE RENFORCÉE ! Niveau ${level} atteint (${xp} XP) ! Les archives 2006–2046 gagnent en netteté !`,
      fallbackEvent: (eventName) =>
        `Événement "${eventName}" capturé ! Lumi veille sur les archives temporelles.`,
      tips: [
        'Archive 2006–2046 : en 2046, l’Humanité privilégie la sobriété utile — comme ce musée en SVG léger sans vidéo lourde.',
        'Salle I (Concours Lépine) : condenseur de rosée solaire de poche ou tuile végétale dépolluante, l’astuce bat la démesure.',
        'Salle II (Communs Ouverts) : depuis 2006, 20 éditions de la Nuit de l’Info et les logiciels libres prouvent la force des collectifs.',
        'Salle III (Équipes engagées) : micro-réseaux locaux, prothèses imprimables et traduction universelle rendent le progrès accessible à tous.',
        'Salle IV (Hasards heureux) : la bio-luminescence urbaine sans électricité est née d’une erreur heureuse en laboratoire !',
        'Sécurité Supabase : ne mettez jamais votre clé service_role côté client, utilisez toujours RLS + anon key.',
      ],
      sectionHelp: {
        hero: 'Vous êtes dans le Hall d’Accueil (2006–2046) ! Revenus de 2046, nos souvenirs s’effacent : cliquez sur « Réveiller Lumi » ou explorez les 4 salles.',
        timeline:
          'Voici la Frise Chronologique 2006 → 2046 ! Cliquez sur chaque décennie pour entendre comment l’Humanité a transformé les défis en progrès.',
        moods:
          'Dans les 4 Salles du Musée, filtrez par Exposition Permanente, Éphémère ou Collection Insolite et écoutez le commentaire de Lumi sur chaque cartel.',
        challenge:
          'Voici le Parcours « Conservateur du Futur » ! Répondez aux 5 questions pour fixer les découvertes 2006–2046.',
        'eco-form':
          'Dans la Capsule Temporelle, consignez une invention ou aventure humaine (2006–2046) et parcourez la galerie des contributions (+50 XP).',
        architecture:
          'Archives Techniques : Zustand gère la mémoire, Framer Motion anime Lumi et Supabase sauvegarde les découvertes.',
        'a-propos':
          "Sortie du Musée : retrouvez les crédits de l'équipe Nuit de l'Info 2026 (CESI Arras) et notre démarche d'éco-conception.",
        general:
          'Je suis Lumi, conservatrice du Musée 2006–2046. Posez-moi une question ou utilisez les raccourcis ci-dessous !',
      },
      events: {
        welcome:
          "Bienvenue au Musée des Réussites de l'Humanité (2006–2046) ! Revenus de 2046, sauvons ces souvenirs avant qu'ils ne s'effacent !",
        section_hero:
          "Hall d'Accueil 2006–2046 ! Revenus à quelques minutes de la 20ᵉ édition, stabilisons ensemble la mémoire temporelle.",
        section_timeline:
          "Frise Chronologique 2006 → 2046 ! Parcourez les 4 décennies charnières entre l'éveil des communs et la symbiose de 2046.",
        section_moods:
          "Salles du Musée détectées ! Lisez les cartels des 16 œuvres : savants fous, collectifs passionnés, équipes engagées et hasards heureux.",
        section_challenge:
          "Parcours « Conservateur du Futur » ! Répondez aux 5 questions sur les découvertes entre 2006 et 2046.",
        'section_eco-form':
          "Capsule Temporelle ouverte ! Ajoutez une réussite (2006–2046) au musée et explorez la galerie des contributions (+50 XP).",
        section_architecture:
          'Section Architecture : Zustand pilote la mémoire du musée, Framer Motion anime Lumi, et Supabase conserve les entrées.',
        'section_a-propos':
          "Sortie du Musée ! Lumi reste 100% SVG, sobre et accessible pour inspirer les Nuitudiants jusqu'à l'aube.",
        mascot_clicked:
          "Chouette, un visiteur curieux ! Posez-moi une question sur le Musée 2006–2046 ou générez une idée pour la Capsule Temporelle !",
        mascot_wakeup:
          "Mémoire temporelle 2046 calibrée ! Lumi est prête à guider les Nuitudiants dans les 4 salles du musée.",
        challenge_success:
          "Souvenir sauvegardé ! Votre équipe stabilise les archives 2006–2046 et gagne un bonus d'XP !",
        challenge_fail:
          'Souvenir encore flou ! Mais pas de panique : utilisez mon bouton de correction ou tentez la suite.',
        defi_nuit_info:
          "Mission 20ᵉ édition : rassembler d'urgence les réussites de 2006 à 2046 pour guider les Nuitudiants avant 8h00 !",
        idle_sleep:
          'Zzz... Veille temporelle du musée. Cliquez sur moi pour poursuivre l’exploration 2006–2046 !',
        night_owl_easter_egg:
          "Archive secrète 2046 débloquée ! Les Nuitudiants qui veillent tard reçoivent le regard doré de Lumi.",
      },
      clippyEvents: {
        activated:
          "📎 On dirait que vous avez activé le Mode Clippy au Musée 2006–2046 ! Je vais suivre CHAQUE salle avec vous. Voulez-vous de l'aide ?",
        section_hero:
          "📎 On dirait que vous arrivez de 2046 dans le Hall d'Accueil ! Voulez-vous réveiller Lumi ou explorer les 4 salles ?",
        section_timeline:
          "📎 On dirait que vous voyagez sur la Frise 2006 → 2046 ! Cliquez sur une décennie pour stabiliser son archive !",
        section_moods:
          "📎 On dirait que vous parcourez les 16 cartels du Musée ! Cliquez sur « Écouter le commentaire de Lumi » sur n'importe quelle œuvre !",
        section_challenge:
          "📎 On dirait que vous relevez le parcours Conservateur du Futur ! Si une date ou une invention vous échappe, je peux corriger pour vous !",
        'section_eco-form':
          "📎 On dirait que vous scellez une réussite dans la Capsule Temporelle ! Besoin d'un coup de trombone pour valider ?",
        'section_a-propos':
          "📎 On dirait que vous scrollez jusqu'à la sortie du Musée ! Je me pousse pour vous laisser lire — besoin de remonter ?",
        idle_sleep:
          "📎 Toc toc ! Cela fait 30 secondes sans clic. On dirait que la mémoire de 2046 vacille — on explore la Capsule Temporelle ?",
        challenge_success:
          "📎 Bravo ! On dirait que vous avez sauvé ce souvenir de 2046 ! On passe à l'étape suivante ?",
        challenge_fail:
          "📎 Oups ! On dirait que ce souvenir s'efface ! Voulez-vous que je le corrige pour vous ?",
        mascot_clicked:
          "📎 Besoin d'une conservatrice rétro ? Posez-moi une question sur le Musée 2006–2046 ou lancez le Quiz éclair !",
        mascot_wakeup:
          "📎 Mode Clippy calibré pour la 20ᵉ Nuit de l'Info ! En route vers les 4 salles de 2006 à 2046 !",
      },
      intrusionChanged: {
        muted: 'Mode Muet activé. Lumi reste silencieux et discret jusqu’à votre prochain clic.',
        discreet: 'Mode Discret activé. Je mets à jour mon statut sans vous interrompre.',
        balanced: 'Mode Équilibré activé. Je réagis aux moments clés avec des actions utiles.',
        chatty: 'Mode Bavard activé ! Attendez-vous à plein d’astuces et de commentaires en direct.',
        clippy: '📎 On dirait que vous voulez l’expérience rétro ! Mode Clippy activé — promis, je reste utile !',
      },
      formErrorSay:
        "Oups ! Le champ est vide ou trop court (min. 3 caractères). Je peux remplir une phrase exemple pour vous !",
      formErrorClippySay:
        "📎 On dirait que vous essayez de faire parler Lumi sans écrire de texte ! Cliquez sur « Corriger / Remplir pour moi » !",
      formFilledSay:
        "C'est rempli et envoyé ! Lumi est prêt pour la suite — on passe au Mini-Défi ?",
      challengeErrorTargetedSay: (explanation) =>
        `Erreur détectée : ${explanation} Cliquez sur « Corriger / Remplir pour moi » pour valider la bonne réponse.`,
      challengeFixedSay: (explanation) =>
        `Corrigé ! ${explanation} (+35 XP)`,
      positionResetSay: 'Position réinitialisée dans le coin par défaut.',
      positionLockedSay: 'Position verrouillée : Lumi ne bougera plus automatiquement.',
      positionUnlockedSay: 'Position déverrouillée : esquive contextuelle réactivée.',
      proactiveCheckIn:
        "Tu es toujours là ? As-tu besoin d'un coup de main pour tester le formulaire ou explorer le site ?",
      proactiveYesButton: 'Oui, aide-moi',
      proactiveNoButton: 'Non merci',
      proactiveGuideReply:
        "Super ! Je t'ai amené juste devant la zone interactive. Dis-moi si tu veux un coup de pouce !",
      ecoFormErrorSay: (issues) =>
        `Je peux vous aider à corriger votre archive. ${issues.join(' · ')}`,
      ecoFormErrorClippySay: (issues) =>
        `📎 On dirait que ce champ a un souci : ${issues.join(' · ')} ! Voulez-vous que je le corrige pour vous ?`,
      ecoFieldFixedSay: (fieldLabel) =>
        `Champ « ${fieldLabel} » corrigé et validé ! Lumi est ravi !`,
      ecoFormFixedSay:
        'Tous les champs invalides ont été corrigés ! Cliquez sur valider pour empocher +50 XP.',
      ecoFormSuccessSay: (projectName) =>
        `Bravo ! Projet « ${projectName} » enregistré dans le Diagnostic Éco-Code ! Votre équipe gagne +50 XP !`,
    },
    intrusion: {
      muted: {
        label: 'Muet',
        shortLabel: 'Muet',
        description: 'Silence complet, aucune ouverture auto ni son.',
      },
      discreet: {
        label: 'Discret',
        shortLabel: 'Discret',
        description: 'Badge discret sans ouvrir la bulle tout seul.',
      },
      balanced: {
        label: 'Standard',
        shortLabel: 'Équilibré',
        description: 'Aide aux moments clés, sans insister.',
      },
      chatty: {
        label: 'Bavard',
        shortLabel: 'Bavard',
        description: 'Réagit à chaque section et partage plus d’astuces.',
      },
      clippy: {
        label: '📎 Mode Clippy (Bonus)',
        shortLabel: '📎 Clippy',
        description: 'Parodique et insistant (« On dirait que vous essayez de... »).',
      },
    },
    actionButtons: {
      goto_moods: 'Explorer les 4 Salles',
      goto_challenge: 'Sauver les Souvenirs',
      goto_hero: "Remonter au Hall d'Accueil",
      goto_about: 'Voir À propos',
      wake_up: 'Réveiller Lumi',
      enable_discreet: 'Activer le mode sobre/discret',
      fix_challenge_error: 'Corriger / Remplir pour moi',
      next_challenge_step: 'Étape suivante →',
      view_challenge_recap: 'Voir le bilan →',
      open_flash_quiz: 'Lancer le Quiz éclair',
      fix_eco_field: 'Corriger ce champ pour moi',
      fix_eco_form: 'Corriger avec Lumi',
      fill_archive_example: 'Préparer un exemple de contribution',
      goto_eco_form: 'Ouvrir la Capsule Temporelle',
    },
    avatar: {
      ariaLabel: (moodLabel) => `Mascotte Lumi — humeur : ${moodLabel}`,
    },
    moods: {
      idle: {
        label: 'Idle',
        badgeLabel: 'En veille',
        avatarLabel: 'Veille active',
        description:
          'Respiration lente, clignement et pupilles qui suivent le curseur.',
        sampleMessage:
          'Tout est calme sur le radar. Prêt à analyser votre prochaine action !',
      },
      happy: {
        label: 'Happy',
        badgeLabel: 'Content',
        avatarLabel: 'Enjoué',
        description: 'Yeux en croissant, ailes légères et halo émeraude.',
        sampleMessage:
          "Super dynamique d'équipe ! Le code compile sans un seul warning !",
      },
      thinking: {
        label: 'Thinking',
        badgeLabel: 'Réfléchit',
        avatarLabel: 'Réflexion',
        description: 'Tête penchée, regard en coin et bulle « ? ».',
        sampleMessage:
          'Hmm... Et si on optimisait ce composant avant le rendu final ?',
      },
      alert: {
        label: 'Alert',
        badgeLabel: 'Alerte',
        avatarLabel: 'Alerte',
        description: 'Secousse courte, antenne vive et badge « ! ».',
        sampleMessage:
          'Attention ! Vérifiez bien les variables .env avant de pousser en prod !',
      },
      celebrating: {
        label: 'Celebrating',
        badgeLabel: 'Fête',
        avatarLabel: 'Célébration',
        description: 'Saut, étincelles et halo doré autour du corps.',
        sampleMessage:
          'Hourra ! Défi validé ! Lumi célèbre votre réussite nocturne !',
      },
      sleeping: {
        label: 'Sleeping',
        badgeLabel: 'Endormi',
        avatarLabel: 'En veille',
        description: 'Paupières closes, respiration ample et « Zzz » lents.',
        sampleMessage: 'Zzz... Lumi recharge ses batteries pour le sprint final.',
      },
    },
    header: {
      brandTitlePrefix: "Nuit de l'Info",
      brandTitleYear: '2026',
      brandSubtitle: 'Lumi · Patrimoine & Futur 2006–2046',
      navAriaLabel: 'Navigation principale',
      mobileNavAriaLabel: 'Navigation mobile',
      nav: {
        hero: 'Hall 2006–2046',
        timeline: 'Frise 2006–2046',
        moods: 'Les 4 Salles',
        challenge: 'Conservateur',
        about: 'À propos',
      },
      languageLabel: 'Choisir la langue',
      dbConnected: 'Supabase connecté',
      dbDemo: 'Mode démo local',
      levelShort: (level) => `Niv. ${level}`,
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      readingProgressAria: 'Progression de lecture',
    },
    hero: {
      eyebrow: "20ᵉ édition · Nuit de l'Info 2026 · Archives Patrimoine & Futur",
      titleBefore: 'Le Musée des Réussites de l’Humanité, guidé par ',
      titleHighlight: 'Lumi',
      titleAfter: ' (2006 – 2046).',
      subtitle:
        "Vingt ans de Nuit de l’Info (2006–2026) : après avoir saisi un prompt improbable dans une obscure IA, nous avons été propulsés vingt ans plus loin, en 2046. Là-bas, malgré des crises redoutables, l’Humanité a trouvé comment vivre, coopérer et inventer avec discernement. Revenus à quelques minutes du coup d’envoi de la 20ᵉ édition, nos souvenirs de 2046 vacillent déjà : ce musée réunit d’urgence les archives de 2006 à 2046 avant qu’elles ne disparaissent.",
      wakeUpButton: 'Réveiller Lumi',
      challengeButton: 'Parcours Conservateur',
      resetXpButton: 'Reset Mémoire',
      stats: {
        mood: 'Humeur',
        section: 'Zone / Salle',
        totalXp: 'Mémoire XP',
        interactions: 'Explorations',
      },
      liveScenePill: 'Conservatrice live · les yeux suivent le visiteur',
      levelLabel: (level) => `Niveau ${level}`,
      sceneHint:
        'Explorez la frise, les 16 cartels, le parcours et la Capsule Temporelle avant que les souvenirs de 2046 ne s’effacent.',
      temporalMemoryLabel: 'Stabilité de la Mémoire Temporelle',
      temporalMemoryHint: 'Progresse en visitant les décennies, cartels et défis avec Lumi',
      temporalPromptStory:
        '20 ans de Nuit de l’Info (2006–2026) → Accident de prompt IA → Projection 2046 → Sauvetage d’archives avant l’aube',
      narrativeQuote:
        '« Ce que l’Humanité sauve de l’oubli aujourd’hui devient la boîte à outils des générations de 2046. »',
      keyFigures: [
        {
          value: '40 ans',
          label: 'd’archives 2006–2046',
          detail: 'Quatre décennies de génie collectif',
        },
        {
          value: '16 œuvres',
          label: '& inventions documentées',
          detail: 'Cartels permanents, éphémères & insolites',
        },
        {
          value: '4 salles',
          label: '+ 1 capsule ouverte',
          detail: 'Patrimoine vivant et contributif',
        },
      ],
    },
    timeline: {
      eyebrow: '01 · Frise Chronologique Interactive (2006 ↔ 2046)',
      title: 'Quarante ans de bascules décisives, décennie par décennie.',
      subtitle:
        'Naviguez de la naissance de la Nuit de l’Info en 2006 jusqu’à la symbiose intelligente de 2046. Cliquez sur une époque pour stabiliser son archive avec Lumi (+5 XP).',
      stepNodes: ['2006', '2016', '2026', '2036', '2046'],
      eraPrefix: 'Époque archivée',
      highlightsHeading: 'Jalons marquants de la décennie',
      listenButton: 'Écouter le récit de Lumi',
      savedBadge: 'Décennie stabilisée',
      eras: [
        {
          id: '2006-2015',
          period: '2006–2015',
          milestoneYear: '2006',
          badge: 'Genèse & Open Source',
          title: 'L’Éveil des Communs',
          summary:
            'Naissance de la Nuit de l’Info, essor du logiciel libre, cartes électroniques accessibles (Arduino, Raspberry Pi) et démocratisation mondiale du savoir partagé.',
          highlights: [
            'Premières éditions de la Nuit de l’Info : coder utile et solidaire en une nuit.',
            'Démocratisation des fablabs, d’Arduino et des licences libres Creative Commons.',
            'Essor fulgurant de Wikipédia citoyen et des encyclopédies collaboratives multilingues.',
          ],
          lumiNote:
            'Décennie 2006–2015 : tout a commencé par des communautés refusant de garder le savoir sous clé — c’est le socle de tout notre musée !',
        },
        {
          id: '2016-2026',
          period: '2016–2026',
          milestoneYear: '2016 → 2026',
          badge: 'Transition & Sobriété',
          title: 'La Bascule Citoyenne',
          summary:
            'Mobilisation climatique des jeunesses, essor des low-tech ingénieuses, généralisation de l’accessibilité numérique universelle et apparition des premières IA frugales.',
          highlights: [
            'Émergence des réseaux low-tech : réparabilité, sobriété matérielle et autonomie locale.',
            'Standardisation de l’accessibilité web (RGAA, WCAG, navigation clavier & RTL).',
            '20ᵉ Nuit de l’Info (2026) : l’accident de prompt qui ouvre la fenêtre temporelle vers 2046.',
          ],
          lumiNote:
            'Décennie 2016–2026 : les Nuitudiants passent du simple prototype à l’impact éthique, sobre et inclusif !',
        },
        {
          id: '2027-2036',
          period: '2027–2036',
          milestoneYear: '2036',
          badge: 'Ingénierie Vivante',
          title: 'L’Âge du Biomimétisme & Concours Lépine',
          summary:
            'Matériaux vivants capables de s’auto-réparer, villes éponges retenant chaque pluie d’orage et micro-réseaux solaires partagés à l’échelle d’un quartier.',
          highlights: [
            'Villes éponges végétalisées réduisant les îlots de chaleur de 4 °C sans climatisation.',
            'Nouvelle vague d’inventeurs type Concours Lépine dédiés à l’eau et l’énergie de poche.',
            'Micro-réseaux solaires de quartier résilients face aux canicules et coupures.',
          ],
          lumiNote:
            'Décennie 2027–2036 : au lieu de lutter contre le vivant, les ingénieurs copient les écosystèmes et récompensent l’astuce simple.',
        },
        {
          id: '2037-2046',
          period: '2037–2046',
          milestoneYear: '2046',
          badge: 'Horizon 2046',
          title: 'La Symbiose Intelligente',
          summary:
            'Santé préventive open-source, traduction universelle instantanée sur appareil local et réhabilitation scientifique des savoirs architecturaux et agricoles ancestraux.',
          highlights: [
            'Diagnostics médicaux ouverts et prothèses évolutives imprimées localement.',
            'Traduction universelle hors-ligne reliant langues parlées, écrites et signées.',
            'Alliance des savoirs ancestraux (terre crue, qanats, agroforesterie) et des capteurs frugaux.',
          ],
          lumiNote:
            'Horizon 2037–2046 : en 2046, le vrai futur ne chasse pas le passé — il marie savoirs millénaires et technologies sobres !',
        },
      ],
    },
    moodLab: {
      eyebrow: '02 · Salles Thématiques & Cartels d’Archives',
      title: 'Quatre salles et seize pièces majeures de 2006 à 2046.',
      subtitle:
        "Explorez les cartels muséaux complets entre Expositions Permanentes, Expositions Éphémères (souvenirs fragiles de 2046) et Collections Insolites. Chaque œuvre délivre un commentaire inédit de Lumi.",
      easterEggButton: 'Artefact secret de 2046',
      activeBadge: 'Actif',
      xpBadge: '+5 XP',
      quote: (text) => `« ${text} »`,






      filterLabel: 'Filtrer par type d’exposition',
      filters: {
        all: 'Toutes',
        permanent: 'Exposition Permanente',
        ephemeral: 'Exposition Éphémère (Souvenir fragile 2046)',
        curiosity: 'Collection Insolite',
      },
      filterReplies: {
        all: 'Voici les 16 pièces archivées entre 2006 et 2046 à travers nos 4 salles thématiques !',
        permanent: 'Expositions Permanentes : les réussites solides et durables qui ont traversé 2006–2046.',
        ephemeral: 'Expositions Éphémères : attention, ce sont des souvenirs fragiles de 2046 prêts à s’effacer ! Cliquez pour les fixer.',
        curiosity: 'Collections Insolites : les accidents géniaux et trouvailles inattendues rapportées de 2046 !',
      },
      roomAllLabel: 'Toutes les salles',
      exhibitCount: (count) => `${count.toLocaleString('fr')} œuvres`,
      roomReplies: {
        all: 'Vue panoramique sur les 4 salles et les 16 cartels du Musée (2006–2046).',
        'salle-1': 'Salle I : bienvenue chez les savants un peu fous et les lauréats du Concours Lépine (2006–2046) !',
        'salle-2': 'Salle II : ici battent les Communs Ouverts, Wikipédia citoyen et 20 éditions de Nuit de l’Info !',
        'salle-3': 'Salle III : micro-réseaux locaux, prothèses imprimables, villes éponges et inclusion universelle !',
        'salle-4': 'Salle IV : hasards heureux, erreurs fertiles de labo et collections insolites de 2046 !',
      },
      exhibitionBadges: {
        permanent: 'Exposition Permanente',
        ephemeral: 'Éphémère · Souvenir fragile 2046',
        curiosity: 'Collection Insolite',
      },
      cartelLabels: {
        inventory: 'N° d’archive',
        year: 'Année',
        origin: 'Inventeur / Collectif',
        status: 'Statut',
        impact: 'Impact humain',
      },
      listenLumiButton: 'Écouter le commentaire de Lumi',
      rooms: [
        {
          id: 'salle-1',
          code: 'AILE 01',
          title: 'Savants un peu fous & Inventions du Concours Lépine (2006–2046)',
          origin: 'Objets géniaux et astucieux du quotidien',
        },
        {
          id: 'salle-2',
          code: 'AILE 02',
          title: 'Collectifs passionnés & Communs Ouverts',
          origin: '20 ans de créativité numérique, logiciels libres & entraide',
        },
        {
          id: 'salle-3',
          code: 'AILE 03',
          title: 'Équipes engagées : Climat, Solidarité & Accessibilité',
          origin: 'Solutions concrètes pour l’inclusion et la sobriété',
        },
        {
          id: 'salle-4',
          code: 'AILE 04',
          title: 'Hasards heureux & Collections Insolites',
          origin: 'Découvertes nées d’un accident génial en laboratoire',
        },
      ],
      exhibits: [
        {
          id: 'ex-condenseur',
          inventoryCode: 'INV-2034-LP01',
          roomId: 'salle-1',
          exhibitionType: 'permanent',
          year: '2034',
          origin: 'Atelier Lépine Méditerranée & FabLabs citoyens',
          title: 'Condenseur de rosée solaire de poche',
          summary:
            'Boîtier pliable inspiré des lauréats du Concours Lépine, tapissé d’une membrane bio-inspirée des scarabées du désert. Il capte l’humidité nocturne et matinale sans aucune prise électrique ni filtre jetable. Chaque unité tient dans un sac à dos d’écolier ou de secouriste.',
          impact: 'Jusqu’à 2 litres d’eau pure par matinée dans les zones rurales isolées.',
          lumiStory: 'Salle I (2034) : né sur un stand du Concours Lépine, ce condenseur solaire de poche donne 2 litres d’eau pure chaque matin sans un seul watt réseau !',
          mood: 'happy',
        },
        {
          id: 'ex-tuile',
          inventoryCode: 'INV-2039-LP04',
          roomId: 'salle-1',
          exhibitionType: 'ephemeral',
          year: '2039',
          origin: 'Céramistes & briqueteurs indépendants du Nord',
          title: 'Tuile végétale dépolluante',
          summary:
            'Céramique poreuse cuite à basse température et colonisée de mousses autochtones résistantes au gel comme aux canicules. Installée sur les toitures existantes sans charpente lourde, elle piège les particules fines urbaines et retient les pluies d’orage.',
          impact: 'Baisse mesurée de 4 °C sous les combles urbains sans climatisation mécanique.',
          lumiStory: 'Souvenir fragile 2039 : un inventeur un peu fou a marié argile locale et bryophytes pour rafraîchir les toits de 4 °C naturellement !',
          mood: 'thinking',
        },
        {
          id: 'ex-clavier',
          inventoryCode: 'INV-2029-LP07',
          roomId: 'salle-1',
          exhibitionType: 'curiosity',
          year: '2029',
          origin: 'Collectif Nuitudiants & Horlogers jurassiens',
          title: 'Clavier mécanique auto-alimenté',
          summary:
            'Chaque frappe sur les touches mécaniques actionne un micro-générateur piézoélectrique inspiré des montres automatiques d’antan. Un condensateur haute durée accumule l’énergie de frappe pour émettre en basse consommation sans jamais contenir de batterie au lithium.',
          impact: 'Zéro batterie chimique et autonomie illimitée pour les développeurs et journalistes terrain.',
          lumiStory: 'Collection Insolite (2029) : inventé pour coder toute la Nuit de l’Info sans chargeur ! Plus vous tapez vite, plus le clavier rayonne.',
          mood: 'celebrating',
        },
        {
          id: 'ex-frigo-argile',
          inventoryCode: 'INV-2032-LP11',
          roomId: 'salle-1',
          exhibitionType: 'permanent',
          year: '2032',
          origin: 'Ingénieurs frugaux & potiers du Sahel et d’Arras',
          title: 'Conservateur évaporatif modulaire en terre crue',
          summary:
            'Réinvention modulaire du principe millénaire du pot-dans-le-pot couplé à un capteur passif d’hygrométrie en laiton. Fabriqué localement avec de l’argile et du sable humide, il conserve vaccins thermosensibles et récoltes fraîches sans compresseur ni fluide polluant.',
          impact: 'Réduction de 65 % des pertes alimentaires et médicales dans les dispensaires hors réseau.',
          lumiStory: 'Salle I (2032) : la rencontre entre le savoir ancestral de la terre cuite et un cadran de contrôle low-tech primé au Concours Lépine !',
          mood: 'happy',
        },
        {
          id: 'ex-wikipedia',
          inventoryCode: 'INV-2006-CM01',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2006–2046',
          origin: 'Communautés bénévoles & projet Kiwix hors-ligne',
          title: 'Wikipédia citoyen & Communs du savoir',
          summary:
            'Quarante ans de connaissances vérifiées, sourcées et traduites bénévolement dans plus de 300 langues vivantes et régionales. En 2046, l’intégralité de l’encyclopédie tient sur des micro-bibliothèques solaires déployées dans les écoles rurales et navires humanitaires.',
          impact: 'Accès universel, gratuit et sans publicité au patrimoine scientifique et culturel mondial.',
          lumiStory: 'Salle II (2006–2046) : la preuve vivante que des millions d’anonymes peuvent bâtir le plus grand bien commun éducatif de l’Histoire !',
          mood: 'happy',
        },
        {
          id: 'ex-ndi',
          inventoryCode: 'INV-2026-CM02',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2006–2026',
          origin: '20 générations de Nuitudiants & mentors bénévoles',
          title: '20 éditions de la Nuit de l’Info & logiciels libres',
          summary:
            'Vingt ans d’étudiantes, d’étudiants, de designers et d’associations relevant ensemble des défis sociétaux en une seule nuit blanche. D’Arduino aux bibliothèques libres modernes, leurs prototypes ont irrigué l’écosystème numérique citoyen francophone et international.',
          impact: 'Plus de 10 000 projets ouverts et des centaines d’outils solidaires nés jusqu’au lever du jour.',
          lumiStory: 'Salle II (20ᵉ édition) : c’est lors de cette nuit historique de 2026 que notre prompt a ouvert la porte vers 2046 — à vous d’écrire la suite !',
          mood: 'celebrating',
        },
        {
          id: 'ex-mesh',
          inventoryCode: 'INV-2041-CM06',
          roomId: 'salle-2',
          exhibitionType: 'ephemeral',
          year: '2041',
          origin: 'Collectifs radio-amateurs & réseaux citoyens LoRa',
          title: 'Réseaux d’entraide maillés hors-ligne',
          summary:
            'Balises communautaires à très basse consommation installées sur les clochers, écoles et toits partagés pour relayer alertes météo et messages vitaux. Même lorsque les câbles sous-marins ou les datacenters coupent, la chaîne d’information locale reste intacte.',
          impact: 'Continuité de la coordination citoyenne et des secours locaux lors des tempêtes majeures.',
          lumiStory: 'Souvenir fragile 2041 : un simple nœud solaire sur un balcon suffit à maintenir tout un village connecté sans dépendre d’un géant du cloud !',
          mood: 'alert',
        },
        {
          id: 'ex-repair-cafe',
          inventoryCode: 'INV-2028-CM09',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2028',
          origin: 'Réseau international des Repair Cafés & Tiers-Lieux',
          title: 'Passeport Universel de Réparabilité Ouverte',
          summary:
            'Registre libre regroupant schémas électroniques, plans de pièces imprimables en 3D et guides illustrés de diagnostic pour tout appareil du quotidien. Chaque objet public ou domestique porte un QR code gravé menant directement à sa notice de démontage perpétuelle.',
          impact: 'Durée de vie moyenne des équipements multipliée par 3,5 entre 2026 et 2046.',
          lumiStory: 'Salle II (2028) : l’obsolescence programmée a perdu la partie le jour où chaque schéma de réparation est devenu un bien commun public !',
          mood: 'thinking',
        },
        {
          id: 'ex-microgrid',
          inventoryCode: 'INV-2036-EQ01',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2036',
          origin: 'Coopératives énergétiques de quartier',
          title: 'Micro-réseaux énergétiques locaux & solidaires',
          summary:
            'Boucles électriques intelligentes de proximité pilotées par algorithmes sobres, reliant toitures solaires d’écoles, volants d’inertie mécaniques et hôpitaux. Les surplus diurnes alimentent automatiquement les foyers vulnérables sans spéculation ni perte de transport.',
          impact: 'Autonomie énergétique locale à 78 % et division par quatre des pertes en ligne.',
          lumiStory: 'Salle III (2036) : fini le transport énergivore sur mille kilomètres — chaque quartier partage son propre courant propre et solidaire !',
          mood: 'happy',
        },
        {
          id: 'ex-prothese',
          inventoryCode: 'INV-2031-EQ04',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2031',
          origin: 'Équipes biomédicales open-source e-Nable 2030',
          title: 'Prothèses open-source imprimables & évolutives',
          summary:
            'Plans paramétriques gratuits permettant à n’importe quel atelier de quartier d’imprimer une main ou un avant-bras léger en bio-polymère recyclé. Des charnières réglables accompagnent la croissance des enfants sans nécessiter un remplacement complet coûteux.',
          impact: 'Coût divisé par quarante et mise à disposition sous 3 heures dans les zones isolées.',
          lumiStory: 'Salle III (2031) : des équipes engagées partagent ces plans sous licence libre pour redonner autonomie et sourire aux enfants partout sur Terre.',
          mood: 'celebrating',
        },
        {
          id: 'ex-traduction',
          inventoryCode: 'INV-2044-EQ08',
          roomId: 'salle-3',
          exhibitionType: 'ephemeral',
          year: '2044',
          origin: 'Consortium Accessibilité Universelle & Linguistes libres',
          title: 'Traduction universelle instantanée inclusive',
          summary:
            'Moteur compact exécuté localement sur processeur basse tension, traduisant simultanément parole, texte RTL/LTR et avatars de langue des signes. Aucune conversation médicale ou administrative ne quitte l’appareil, protégeant la vie privée des usagers.',
          impact: 'Suppression des barrières linguistiques et sensorielles dans les services publics et écoles.',
          lumiStory: 'Souvenir fragile 2044 : en 2046, chacun parle dans sa langue — français, anglais, arabe ou langue des signes — tout en étant compris sur-le-champ !',
          mood: 'thinking',
        },
        {
          id: 'ex-ville-eponge',
          inventoryCode: 'INV-2037-EQ12',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2037',
          origin: 'Urbanistes hydrologues & collectifs d’habitants',
          title: 'Villes éponges & Qanats réhabilités',
          summary:
            'Transformation des avenues imperméables en noues perméables inspirées des qanats persans et des cours oasis traditionnelles. L’eau de pluie est filtrée par les racines puis stockée en nappes souterraines fraîches pour l’été et l’agriculture urbaine.',
          impact: 'Baisse de 70 % des inondations éclair et autonomie d’arrosage des îlots nourriciers.',
          lumiStory: 'Salle III (2037) : les villes de 2046 boivent la pluie au lieu de la rejeter aux égouts — une victoire de l’écologie urbaine !',
          mood: 'happy',
        },
        {
          id: 'ex-cicatrisant',
          inventoryCode: 'INV-2038-HZ02',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2038',
          origin: 'Laboratoire des matériaux doux (erreur d’expérience)',
          title: 'Matériaux bio-polymères auto-cicatrisants',
          summary:
            'Découvert lorsqu’un doctorant oublia toute une fin de semaine un échantillon d’algues près d’un capteur d’humidité déréglé. Au contact de l’air ambiant et d’un peu de lumière, les liaisons hydrogène du matériau se ressoudent d’elles-mêmes sans colle ni chauffage.',
          impact: 'Coques d’appareils, joints et tuyaux réparés en quelques heures sans aucun déchet.',
          lumiStory: 'Salle IV (2038) : un oubli du vendredi soir a offert à l’Humanité des matériaux qui cicatrisent tout seuls comme l’écorce d’un arbre !',
          mood: 'thinking',
        },
        {
          id: 'ex-biolum',
          inventoryCode: 'INV-2045-HZ05',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2045',
          origin: 'Biologistes marins & éclairagistes urbains',
          title: 'Bio-luminescence urbaine sans électricité',
          summary:
            'Née d’une culture marine oubliée dans une armoire obscure qui réagit au souffle du vent nocturne. Encapsulées dans des bornes de verre recyclé nourries d’eau de pluie, ces micro-algues diffusent une lueur turquoise apaisante le long des pistes cyclables.',
          impact: 'Éclairage doux zéro-watt respectueux des insectes pollinisateurs et du ciel étoilé.',
          lumiStory: 'Collection Insolite (2045) : en 2046, la nuit urbaine brille grâce à des micro-algues paisibles, sans polluer ni brûler un watt !',
          mood: 'celebrating',
        },
        {
          id: 'ex-calculette',
          inventoryCode: 'INV-2042-HZ07',
          roomId: 'salle-4',
          exhibitionType: 'ephemeral',
          year: '2042',
          origin: 'Archiviste logiciel du Musée 2006–2046',
          title: 'Compression frugale issue d’un bug rétro',
          summary:
            'En restaurant l’émulateur d’une calculatrice de 2006, un développeur observa qu’un dépassement d’entier inattendu créait un motif mathématique d’une compacité rare. Ce hasard devint la base d’un codec libre capable de compresser cartes et archives muséales à 92 %.',
          impact: 'Réduction massive du stockage cloud et accès fluide aux archives même en très bas débit.',
          lumiStory: 'Souvenir fragile 2042 : qui aurait cru qu’un vieux bug de 2006 allégerait tous les serveurs culturels de 2046 ?',
          mood: 'alert',
        },
        {
          id: 'ex-sourdine',
          inventoryCode: 'INV-2040-HZ10',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2040',
          origin: 'Luthiers acousticiens & ingénieurs son',
          title: 'Vitre acoustique à géométrie d’orgue silencieuse',
          summary:
            'Lors d’un essai raté de haut-parleur imprimé à l’envers, des chercheurs obtinrent une grille alvéolaire annulant uniquement le vacarme routier tout en laissant passer le chant des oiseaux et les voix humaines. Elle équipe aujourd’hui écoles et hôpitaux en centre-ville.',
          impact: 'Silence urbain retrouvé sans fermeture hermétique ni énergie électrique.',
          lumiStory: 'Salle IV (2040) : même les erreurs d’imprimante 3D deviennent des chefs-d’œuvre quand l’équipe garde l’esprit curieux !',
          mood: 'happy',
        },
      ],
      savedExhibitBadge: 'Commentaire écouté',
      exploreExhibitBadge: 'Archive prête',
      expressionsTitle: 'Humeurs de Lumi (Conservatrice du Musée)',
      expressionsSubtitle: 'Testez directement les 6 expressions SVG de Lumi ou faites-la parler.',
    },
    challenge: {
      eyebrow: '03 · Parcours « Conservateur du Futur (2006–2046) »',
      title: 'Cinq épreuves curatoriales à sceller avant l’aube.',
      subtitle:
        'Testez vos connaissances sur les 4 salles, le biomimétisme de 2036, les savoirs ancestraux réhabilités et l’accessibilité universelle. Lumi corrige et explique en direct.',
      progressAria: 'Progression du parcours des souvenirs',
      scoreStatus: (count) =>
        `Mémoire stabilisée · ${count} souvenir${count > 1 ? 's' : ''} sauvé${count > 1 ? 's' : ''}`,
      questionHeader: (index, category) => `Souvenir ${index} · ${category}`,
      answersAria: 'Réponses',
      seeRecap: 'Voir le bilan',
      nextQuestion: 'Souvenir suivant',
      recapItemPrefix: (index) => `S${index}`,
      bonusClaimed: 'Bonus mémoire déjà pris',
      claimBonus: 'Sceller le bilan (+50 XP)',
      replay: 'Rejouer le parcours',
      correctFeedbackSay: (explanation) => `${explanation} (+35 XP)`,
      recapSay: (correct, total, rankTitle) =>
        `Parcours terminé : ${correct}/${total} souvenirs sauvés. Titre : ${rankTitle}.`,
      bonusSay: (correct, total, rankTitle) =>
        `Archives stabilisées : ${correct}/${total}, titre ${rankTitle}. Bonus +50 XP.`,
      resetSay: (total) =>
        `Parcours réinitialisé. Reprise à l'étape 1/${total}.`,
      ranks: {
        perfect: {
          title: 'Grand Conservateur de 2046',
          detail:
            'Tous les souvenirs entre 2006 et 2046 sont intacts. Les générations futures vous remercient !',
        },
        high: {
          title: 'Gardien des Communs',
          detail:
            'Excellente mémoire temporelle. Encore un détail et la collection complète est sauvée.',
        },
        mid: {
          title: 'Éclaireur Temporel',
          detail:
            'Les repères essentiels tiennent. Relisez les cartels des 4 salles avec Lumi.',
        },
        starter: {
          title: 'Apprenti Nuitudiant',
          detail:
            'Les souvenirs de 2046 sont encore fragiles. Rejouez le parcours pour les stabiliser !',
        },
      },
      questions: [
        {
          orderIndex: 1,
          category: 'Concours Lépine du futur',
          question:
            'Dans la Salle I (Savants fous & Concours Lépine 2006–2046), quel objet ingénieux capte l’eau sans réseau électrique ?',
          options: [
            'Un serveur vidéo 8K refroidi au diesel',
            'Le condenseur de rosée solaire de poche',
            'Un écran publicitaire permanent',
          ],
          correctIndex: 1,
          explanation:
            'Exact ! Le condenseur de rosée solaire de poche (2034) illustre l’ingéniosité sobre du Concours Lépine du futur.',
          xpReward: 35,
        },
        {
          orderIndex: 2,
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
        },
        {
          orderIndex: 3,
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
        },
        {
          orderIndex: 4,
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
        },
        {
          orderIndex: 5,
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
        },
      ],
    },
    ecoForm: {
      eyebrow: '04 · Capsule Temporelle « Ajouter une Réussite au Musée (2006–2046) »',
      title: 'Consignez une réussite avant qu’elle ne s’efface.',
      subtitle:
        'Déposez une invention, découverte ou aventure humaine dans la Capsule Temporelle et retrouvez votre contribution dans la galerie en direct. Lumi esquive et corrige sur demande (+50 XP).',
      projectLabel: 'Nom de l’invention / découverte / aventure humaine',
      projectPlaceholder: 'Ex. Condenseur de rosée solaire 2046',
      projectErrorEmpty: 'Le nom de l’invention ou découverte est requis.',
      projectErrorShort: 'Minimum 3 caractères requis pour consigner cette réussite.',
      projectIssueName: 'Nom de l’invention (min. 3 car.)',
      projectSample: 'Tuile végétale dépolluante 2046',
      emailLabel: 'Email du conservateur / visiteur',
      emailPlaceholder: 'conservateur@musee-2046.fr',
      emailErrorEmpty: "L'adresse email du conservateur / visiteur est requise.",
      emailErrorInvalid: "Format d'email invalide (ex. conservateur@musee-2046.fr).",
      emailIssueName: 'Email du conservateur valide',
      emailSample: 'lumi-conservatrice@cesi-arras.fr',
      goalLabel: 'Catégorie du musée',
      goalPlaceholder: 'Choisir une salle / catégorie du musée...',
      goalErrorEmpty: 'Veuillez sélectionner une catégorie du musée.',
      goalIssueName: 'Catégorie du musée',
      goals: [
        { value: 'savants-lepine', label: 'Savants fous & Concours Lépine' },
        { value: 'collectifs-passionnes', label: 'Collectifs passionnés' },
        { value: 'equipes-engagees', label: 'Équipes engagées' },
        { value: 'hasard-insolite', label: 'Hasard heureux & Insolite' },
      ],
      submitButton: 'Sceller dans la Capsule Temporelle (+50 XP)',
      submittedTitle: 'Réussite scellée dans le Musée 2006–2046 !',
      submittedSubtitle: 'Votre souvenir a été inscrit dans la Capsule Temporelle et affiché en galerie (+50 XP).',
      savedCloudLabel: 'Archivé dans Supabase',
      resetForm: 'Consigner une autre réussite',
      galleryTitle: 'Galerie des Contributions Récentes',
      gallerySubtitle: 'Archives citoyennes consignées par les visiteurs et exemples phares de 2006–2046.',
      galleryVisitorBadge: 'Contribution visiteur',
      galleryCuratorBadge: 'Archive du Musée',
      sampleGallery: [
        {
          projectName: 'Puits de fraîcheur en terre crue connectés',
          goal: 'savants-lepine',
          note: 'Refroidissement passif des salles de classe d’été inspiré du patrimoine saharien et des capteurs low-tech.',
          contributor: 'Équipe Éco-Bâtisseurs · Arras',
          year: '2035',
        },
        {
          projectName: 'Wiki-Semences libres & polycultures',
          goal: 'collectifs-passionnes',
          note: 'Base ouverte de 4 200 variétés rustiques résistantes à la sécheresse, traduite en 38 langues locales.',
          contributor: 'Collectif Graines Ouvertes',
          year: '2031',
        },
        {
          projectName: 'Encre algale conductrice lavable',
          goal: 'hasard-insolite',
          note: 'Découverte par hasard lors d’un atelier étudiant pour imprimer des circuits biodégradables sur papier recyclé.',
          contributor: 'Labo Bio-Print · Nuit de l’Info',
          year: '2043',
        },
      ],
    },
    footer: {
      brandTitle: "Lumi — Musée des Réussites (2006–2046)",
      description:
        "20ᵉ édition de la Nuit de l'Info 2026 : un musée Patrimoine & Futur vivant, sobre et accessible pour préserver les réussites humaines entre 2006 et 2046.",
      quickNavHeading: 'Plan du Musée',
      quickLinks: {
        hero: 'Hall 2006–2046',
        timeline: 'Frise 2006–2046',
        moods: 'Les 4 Salles',
        challenge: 'Parcours Conservateur',
      },
      wakeTalkButton: 'Interroger Lumi (Conservatrice)',
      teamHeading: "Nuit de l'Info & Équipe",
      teamNote: "Réalisé durant la 20ᵉ édition de la Nuit de l'Info 2026.",
      teamCredits:
        "Équipe Nuit de l'Info 2026 · Leader : Bou Oubeid Zein El Abidine · Défi « Compagnons d'interface d'antan » — CESI Arras",
      ecoBadge: '100% SVG • Sobriété & Accessibilité 2006–2046',
      backToTop: 'Remonter au Hall',
      copyright: '© 2026 Équipe NDI • Musée 2006–2046 & Lumi',
      tagline: "Mémoire préservée jusqu'à l'aube ✨",
    },
    widget: {
      asideAria: 'Assistant interactif Lumi',
      levelUnlocked: (level) => `Niveau ${level} débloqué`,
      muteTitle: 'Activer les sons',
      unmuteTitle: 'Couper les sons',
      muteAria: 'Activer les sons et réactions auto',
      unmuteAria: 'Activer le mode muet',
      collapseTitle: 'Réduire (Échap)',
      collapseAria: 'Réduire le panneau de dialogue de Lumi',
      collapseLabel: 'Réduire',
      completeTypingAria: 'Afficher immédiatement le message de Lumi',
      messageAria: 'Message de Lumi',
      flashQuizTitle: 'Quiz éclair',
      closeQuiz: 'Fermer',
      quizProgressAria: 'Progression du quiz éclair',
      quizPerfect: 'Sans faute. Lumi vous décerne le badge Éclair.',
      quizGoodTry:
        'Belle tentative. Les explications restent la meilleure révision.',
      replayQuiz: 'Rejouer',
      seeScore: 'Voir le score',
      nextQuestion: 'Question suivante',
      actions: {
        help: 'Aide',
        challenge: 'Défi',
        tip: 'Astuce',
        quiz: 'Quiz',
      },
      ai: {
        questionPlaceholder: 'Pose une question à Lumi sur le Musée 2006–2046...',
        sendAria: 'Envoyer la question à Lumi',
        inventionButton: "✨ Idée d'invention 2046",
        thinkingLabel: 'Lumi réfléchit...',
        modeConnected: 'IA Connectée',
        modeLocal: 'Mode Local',
        localChatReplies: [
          'Entre 2006 et 2046, nos 4 salles montrent comment savants fous du Concours Lépine, collectifs ouverts, équipes engagées et hasards heureux ont bâti un monde plus sobre.',
          'Souvenir de 2046 : en Salle IV, la bio-luminescence urbaine sans électricité éclaire les rues — née d’une simple erreur heureuse en laboratoire !',
          'Astuce de conservatrice : explorez les Expositions Éphémères avant qu’elles ne s’effacent et consignez votre réussite dans la Capsule Temporelle (#eco-form) !',
        ],
        localInventions: [
          {
            projectName: 'Condenseur de rosée solaire 2046',
            goal: 'savants-lepine',
            reply:
              'Idée 2046 (Salle I — Concours Lépine) : « Condenseur de rosée solaire 2046 » — pré-rempli dans la Capsule Temporelle !',
          },
          {
            projectName: 'Réseau Maillé Solidaire 2046',
            goal: 'collectifs-passionnes',
            reply:
              'Idée 2046 (Salle II — Collectifs passionnés) : « Réseau Maillé Solidaire 2046 » — pré-rempli dans la Capsule Temporelle !',
          },
          {
            projectName: 'Bio-Luminescence Zéro-Watt 2046',
            goal: 'hasard-insolite',
            reply:
              'Idée 2046 (Salle IV — Hasards heureux) : « Bio-Luminescence Zéro-Watt 2046 » — pré-rempli dans la Capsule Temporelle !',
          },
        ],
      },
      quizStartSay: 'Prêt pour un quiz éclair ? Une question à la fois.',
      quizCorrectSay: (explanation) => `Bien joué ! +25 XP — ${explanation}`,
      quizWrongSay: (explanation) => `Oups ! ${explanation}`,
      quizFinishedSay: (score, total) =>
        `Quiz éclair terminé : ${score}/${total}. Relancez-le quand vous voulez !`,
      quizReplaySay: 'On recommence le quiz éclair. Première question !',
      xpProgressAria: "Progression d'expérience",
      dockCollapseAria: 'Réduire Lumi',
      dockOpenAria: (level, unread) =>
        `Ouvrir Lumi, niveau ${level}${unread ? ', nouveau message' : ''}`,
      settingsTitle: 'Réglages de Lumi',
      settingsAria: 'Ouvrir ou fermer les réglages de Lumi',
      backToChat: 'Retour',
      silenceOneClick: 'Faire taire',
      silenceOneClickAria: 'Faire taire et réduire Lumi en 1 clic',
      intrusionLabel: "Niveau d'intrusion",
      reducedMotionLabel: 'Animations réduites',
      reducedMotionHint: 'Coupe les animations continues',
      lockPositionLabel: 'Verrouiller la position',
      lockPositionHint: "Désactive l'esquive automatique",
      resetPositionButton: 'Réinitialiser la position',
      dragHandleAria: 'Déplacer Lumi (glisser ou utiliser les flèches)',
      keyboardShortcut: 'Alt + L : ouvrir la discussion ou réduire Lumi',
      dragHint: 'Glisser ou flèches du clavier pour déplacer',
      lockedBadge: 'Verrouillé',
      dodgedStatus: "Lumi s'est décalé pour ne pas gêner votre zone active.",
      clippyBanner: '📎 Mode Clippy · Assistant parodique',
      languageLabel: 'Langue',
      quizBank: [
        {
          question:
            'Dans la Salle I (Concours Lépine 2006–2046), quelle tuile rafraîchit les toits sans climatisation ?',
          options: [
            'Une tuile LED publicitaire',
            'La tuile végétale dépolluante',
            'Un radiateur thermique extérieur',
          ],
          correctIndex: 1,
          explanation:
            'Exact ! La tuile végétale dépolluante associe céramique poreuse et mousses naturelles.',
        },
        {
          question:
            'Quelle salle rassemble les logiciels libres, Wikipédia citoyen et les 20 éditions de la Nuit de l’Info ?',
          options: [
            'Salle II · Collectifs passionnés & Communs Ouverts',
            'Salle IV · Hasards heureux',
            'Salle I · Concours Lépine',
          ],
          correctIndex: 0,
          explanation:
            'Bravo ! La Salle II célèbre 20 ans de créativité numérique collective et d’entraide.',
        },
        {
          question:
            'Pourquoi la bio-luminescence urbaine (2045) figure-t-elle en Salle IV ?',
          options: [
            'Parce qu’elle nécessite une centrale nucléaire dédiée',
            'Parce qu’elle est née d’un hasard heureux en laboratoire et éclaire sans électricité',
            'Parce qu’elle ne fonctionne qu’en vidéo MP4',
          ],
          correctIndex: 1,
          explanation:
            'Exact ! Les erreurs heureuses en laboratoire font partie des collections insolites de 2046.',
        },
      ],
    },
  },

  en: {
    dir: 'ltr',
    meta: {
      title: 'Lumi — Museum of Human Achievements (2006–2046) | Night of Info 2026',
    },
    lumi: {
      name: 'Lumi',
      initialMessage:
        'Welcome to the Museum of Human Achievements (2006–2046)! Our future memories are already fading: let us explore the 4 halls together!',
      languageChanged:
        'English activated! Lumi is ready to help you preserve the 2006–2046 memories!',
      mutedMessage:
        'Quiet & muted mode enabled. I will stay in my corner without interrupting.',
      unmutedMessage:
        'Sound and interactive mode re-enabled! I am listening again.',
      levelUp: (level, xp) =>
        `MEMORY REINFORCED! Level ${level} reached (${xp} XP)! The 2006–2046 archives are crystal clear!`,
      fallbackEvent: (eventName) =>
        `Event "${eventName}" captured! Lumi is guarding the temporal archives.`,
      tips: [
        '2006–2046 Archive: by 2046, Humanity favors purposeful sobriety — like this lean SVG museum with zero heavy video.',
        'Hall I (Concours Lépine): pocket solar dew condensers and plant tiles prove cleverness beats excess.',
        'Hall II (Open Commons): since 2006, 20 Night of Info editions and free software showcase collective power.',
        'Hall III (Committed Teams): local micro-grids, printable prosthetics, and universal translation make progress inclusive.',
        'Hall IV (Happy Accidents): zero-electricity urban bioluminescence came from a lucky lab mistake!',
        'Supabase security: never expose your service_role key on the client; always use RLS + anon key.',
      ],
      sectionHelp: {
        hero: 'You are in the Welcome Hall (2006–2046)! Back from 2046, our memories are fading: click "Wake up Lumi" or explore the 4 halls.',
        timeline:
          'Welcome to the Interactive Timeline (2006 → 2046)! Click each decade to hear how Humanity turned crises into breakthroughs.',
        moods:
          'In the 4 Museum Halls, filter by Permanent, Ephemeral (2046 fragile memory), or Curiosity Collection and read every full museum cartel.',
        challenge:
          'This is the "Curator of the Future" trail! Answer all 5 questions to lock 2006–2046 discoveries in.',
        'eco-form':
          'In the Time Capsule, record an invention or human adventure (2006–2046) and inspect the recent contributions gallery (+50 XP)!',
        architecture:
          'Technical Archives: Zustand handles memory, Framer Motion animates Lumi, and Supabase logs discoveries.',
        'a-propos':
          'Museum Exit: find the Night of Info 2026 team credits (CESI Arras) and our eco-design pledge.',
        general:
          'I am Lumi, curator of the 2006–2046 Museum. Ask me anything or use the shortcuts below!',
      },
      events: {
        welcome:
          'Welcome to the Museum of Human Achievements (2006–2046)! Back from 2046, let us save these memories before they fade!',
        section_hero:
          '2006–2046 Welcome Hall! Returned minutes before the 20th edition, let us stabilize temporal memory together.',
        section_timeline:
          'Interactive Timeline 2006 → 2046! Explore the four decades bridging open commons and 2046 symbiosis.',
        section_moods:
          'Museum Halls detected! Explore 16 detailed cartels across eccentric inventors, passionate collectives, committed teams, and happy accidents.',
        section_challenge:
          '“Curator of the Future” Trail! Answer the 5 questions about discoveries between 2006 and 2046.',
        'section_eco-form':
          'Time Capsule open! Seal an achievement (2006–2046) and browse the live contributions gallery (+50 XP).',
        section_architecture:
          'Architecture section: Zustand drives museum state, Framer Motion animates Lumi, and Supabase logs entries.',
        'section_a-propos':
          'Museum Exit! Lumi stays 100% SVG, lean, and accessible to inspire Nuitudiants until dawn.',
        mascot_clicked:
          'Hehe, curious visitor! Ask me a question about the 2006–2046 Museum or generate an idea for the Time Capsule!',
        mascot_wakeup:
          '2046 Temporal Memory calibrated! Lumi is ready to guide Nuitudiants through all 4 museum halls.',
        challenge_success:
          'Memory saved! Your team stabilizes the 2006–2046 archives and earns an XP bonus!',
        challenge_fail:
          'Memory still blurry! No worries: use my fix button or try the next step.',
        defi_nuit_info:
          '20th Edition Mission: urgently gather 2006–2046 achievements to guide Nuitudiants before 8:00 a.m.!',
        idle_sleep:
          'Zzz... Museum temporal standby. Click me to continue exploring 2006–2046!',
        night_owl_easter_egg:
          "Secret 2046 archive unlocked! Late-night Nuitudiants earn Lumi's golden gaze.",
      },
      clippyEvents: {
        activated:
          '📎 It looks like you enabled Clippy Mode in the 2006–2046 Museum! I will follow EVERY hall with you. Would you like help?',
        section_hero:
          '📎 It looks like you just arrived from 2046 in the Welcome Hall! Want to wake Lumi or explore the 4 halls?',
        section_timeline:
          '📎 It looks like you are browsing the 2006 → 2046 Timeline! Click a decade to anchor its historical archive!',
        section_moods:
          '📎 It looks like you are reading the 16 Museum Cartels! Click "Listen to Lumi’s commentary" on any exhibit!',
        section_challenge:
          "📎 It looks like you are taking the Curator of the Future trail! Don't worry, if a 2046 detail slips away I can fix it for you!",
        'section_eco-form':
          '📎 It looks like you are sealing an achievement in the Time Capsule! Want a paperclip hand to validate?',
        'section_a-propos':
          '📎 It looks like you scrolled to the Museum Exit! I stepped aside so you can read — want to jump back up?',
        idle_sleep:
          '📎 Knock knock! 30 seconds with no clicks. It looks like 2046 memory is flickering — open the Time Capsule?',
        challenge_success:
          '📎 Nice! It looks like you saved that 2046 memory! Ready for the next step?',
        challenge_fail:
          '📎 Oops! It looks like that memory is fading! Would you like me to fix it for you?',
        mascot_clicked:
          '📎 Need a retro curator? Ask me about the 2006–2046 Museum or launch the Flash Quiz!',
        mascot_wakeup:
          '📎 Clippy Mode calibrated for the 20th Night of Info! Onward through the 4 halls of 2006–2046!',
      },
      intrusionChanged: {
        muted: 'Muted mode enabled. Lumi stays silent and out of the way until you click.',
        discreet: 'Discreet mode enabled. I will update quietly without popping open.',
        balanced: 'Balanced mode enabled. I react at key moments with useful shortcuts.',
        chatty: 'Chatty mode enabled! Expect plenty of tips and live commentary.',
        clippy: '📎 It looks like you want the retro assistant vibe! Clippy Mode active — still genuinely helpful!',
      },
      formErrorSay:
        'Oops! The field is empty or too short (min. 3 chars). Want me to fill in a sample line for you?',
      formErrorClippySay:
        '📎 It looks like you are trying to make Lumi speak without typing! Click “Fix / Fill for me”!',
      formFilledSay:
        'All filled and sent! Lumi is ready for the next step — head to the Mini-Challenge?',
      challengeErrorTargetedSay: (explanation) =>
        `Issue spotted: ${explanation} Click “Fix / Fill for me” to apply the right answer.`,
      challengeFixedSay: (explanation) =>
        `Fixed! ${explanation} (+35 XP)`,
      positionResetSay: 'Position reset to the default corner.',
      positionLockedSay: 'Position locked: Lumi will no longer dodge automatically.',
      positionUnlockedSay: 'Position unlocked: contextual auto-dodge is active again.',
      proactiveCheckIn:
        'Still there? Do you need a hand testing the form or exploring the site?',
      proactiveYesButton: 'Yes, help me',
      proactiveNoButton: 'No thanks',
      proactiveGuideReply:
        'Awesome! I brought you right to the interactive section. Let me know if you need a hand!',
      ecoFormErrorSay: (issues) =>
        `I can help you correct your archive. ${issues.join(' · ')}`,
      ecoFormErrorClippySay: (issues) =>
        `📎 It looks like there is an issue with: ${issues.join(' · ')}! Want me to fix it for you?`,
      ecoFieldFixedSay: (fieldLabel) =>
        `Field “${fieldLabel}” fixed and validated! Lumi is smiling!`,
      ecoFormFixedSay:
        'All invalid fields have been fixed! Hit submit to claim +50 XP.',
      ecoFormSuccessSay: (projectName) =>
        `Awesome! Project “${projectName}” saved in Eco-Code Diagnostic! Your team earns +50 XP!`,
    },
    intrusion: {
      muted: {
        label: 'Muted',
        shortLabel: 'Muted',
        description: 'Full silence, no auto-popups or sounds.',
      },
      discreet: {
        label: 'Discreet',
        shortLabel: 'Discreet',
        description: 'Quiet status badge without opening the bubble.',
      },
      balanced: {
        label: 'Standard',
        shortLabel: 'Balanced',
        description: 'Helpful reactions at key moments without nagging.',
      },
      chatty: {
        label: 'Chatty',
        shortLabel: 'Chatty',
        description: 'Reacts on every section and shares extra tips.',
      },
      clippy: {
        label: '📎 Clippy Mode (Bonus)',
        shortLabel: '📎 Clippy',
        description: 'Parodic & insistent (“It looks like you are trying to…”).',
      },
    },
    actionButtons: {
      goto_moods: 'Explore the 4 Halls',
      goto_challenge: 'Save Future Memories',
      goto_hero: 'Back to Welcome Hall',
      goto_about: 'View About',
      wake_up: 'Wake up Lumi',
      enable_discreet: 'Enable discreet/lean mode',
      fix_challenge_error: 'Fix / Fill for me',
      next_challenge_step: 'Next step →',
      view_challenge_recap: 'View summary →',
      open_flash_quiz: 'Start Flash Quiz',
      fix_eco_field: 'Fix this field for me',
      fix_eco_form: 'Correct with Lumi',
      fill_archive_example: 'Prepare a sample contribution',
      goto_eco_form: 'Open Time Capsule',
    },
    avatar: {
      ariaLabel: (moodLabel) => `Lumi Mascot — mood: ${moodLabel}`,
    },
    moods: {
      idle: {
        label: 'Idle',
        badgeLabel: 'Standby',
        avatarLabel: 'Active standby',
        description:
          'Slow breathing, gentle blinking, and pupils tracking your cursor.',
        sampleMessage:
          'All quiet on the radar. Ready to analyze your next move!',
      },
      happy: {
        label: 'Happy',
        badgeLabel: 'Happy',
        avatarLabel: 'Cheerful',
        description: 'Crescent eyes, fluttering wings, and an emerald glow.',
        sampleMessage:
          'Great team momentum! The code compiles with zero warnings!',
      },
      thinking: {
        label: 'Thinking',
        badgeLabel: 'Thinking',
        avatarLabel: 'Thinking',
        description: 'Tilted head, side glance, and floating “?” badge.',
        sampleMessage:
          'Hmm... What if we optimized this component before the final build?',
      },
      alert: {
        label: 'Alert',
        badgeLabel: 'Alert',
        avatarLabel: 'Alert',
        description: 'Quick shake, active antenna, and bright “!” badge.',
        sampleMessage:
          'Heads up! Double-check your .env variables before pushing to prod!',
      },
      celebrating: {
        label: 'Celebrating',
        badgeLabel: 'Party',
        avatarLabel: 'Celebrating',
        description: 'Joyful hop, sparkles, and a golden halo around the body.',
        sampleMessage:
          'Hooray! Challenge cleared! Lumi celebrates your late-night victory!',
      },
      sleeping: {
        label: 'Sleeping',
        badgeLabel: 'Sleeping',
        avatarLabel: 'Asleep',
        description: 'Closed eyelids, deep breathing, and drifting “Zzz”.',
        sampleMessage: 'Zzz... Lumi is recharging batteries for the final sprint.',
      },
    },
    header: {
      brandTitlePrefix: 'Night of Info',
      brandTitleYear: '2026',
      brandSubtitle: 'Lumi · Heritage & Future 2006–2046',
      navAriaLabel: 'Main navigation',
      mobileNavAriaLabel: 'Mobile navigation',
      nav: {
        hero: 'Hall 2006–2046',
        timeline: 'Timeline 2006–2046',
        moods: 'The 4 Halls',
        challenge: 'Curator Trail',
        about: 'About',
      },
      languageLabel: 'Select language',
      dbConnected: 'Supabase connected',
      dbDemo: 'Local demo mode',
      levelShort: (level) => `Lv. ${level}`,
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      readingProgressAria: 'Reading progress',
    },
    hero: {
      eyebrow: '20th Edition · Night of Info 2026 · Heritage & Future Archives',
      titleBefore: 'The Museum of Human Achievements, guided by ',
      titleHighlight: 'Lumi',
      titleAfter: ' (2006 – 2046).',
      subtitle:
        'Twenty years of Night of Info (2006–2026): after typing an absurd prompt into an obscure AI, we were projected twenty years ahead to 2046. Despite daunting crises along the way, Humanity learned to live, cooperate, and innovate wisely. Back just minutes before the 20th edition begins, our 2046 memories are already slipping away — this museum urgently archives everything we witnessed between 2006 and 2046.',
      wakeUpButton: 'Wake up Lumi',
      challengeButton: 'Curator Trail',
      resetXpButton: 'Reset Memory',
      stats: {
        mood: 'Mood',
        section: 'Hall / Zone',
        totalXp: 'Memory XP',
        interactions: 'Explorations',
      },
      liveScenePill: 'Live curator · eyes follow your pointer',
      levelLabel: (level) => `Level ${level}`,
      sceneHint:
        'Explore the timeline, 16 cartels, curator trail, and Time Capsule before 2046 memories fade.',
      temporalMemoryLabel: 'Temporal Memory Stability',
      temporalMemoryHint: 'Grows as you unlock decades, cartels, and curator trials with Lumi',
      temporalPromptStory:
        '20 years of Night of Info (2006–2026) → Random AI prompt mishap → Projected to 2046 → Archive rescue before dawn',
      narrativeQuote:
        '“What Humanity rescues from oblivion today becomes the toolkit of 2046.”',
      keyFigures: [
        {
          value: '40 yrs',
          label: 'of archives 2006–2046',
          detail: 'Four decades of collective ingenuity',
        },
        {
          value: '16 works',
          label: '& documented inventions',
          detail: 'Permanent, ephemeral & curiosity cartels',
        },
        {
          value: '4 halls',
          label: '+ 1 open capsule',
          detail: 'Living heritage & shared contributions',
        },
      ],
    },
    timeline: {
      eyebrow: '01 · Interactive Timeline (2006 ↔ 2046)',
      title: 'Forty years of turning points, decade by decade.',
      subtitle:
        'Travel from the birth of Night of Info in 2006 to the intelligent symbiosis of 2046. Click any era to anchor its historical record with Lumi (+5 XP).',
      stepNodes: ['2006', '2016', '2026', '2036', '2046'],
      eraPrefix: 'Archived Era',
      highlightsHeading: 'Defining milestones of the decade',
      listenButton: 'Hear Lumi’s chronicle',
      savedBadge: 'Era stabilized',
      eras: [
        {
          id: '2006-2015',
          period: '2006–2015',
          milestoneYear: '2006',
          badge: 'Genesis & Open Source',
          title: 'Awakening of the Commons',
          summary:
            'Birth of Night of Info, rise of free software, accessible hardware boards (Arduino, Raspberry Pi), and global democratization of open knowledge.',
          highlights: [
            'First Night of Info editions: coding civic solidarity from dusk till dawn.',
            'Democratization of fablabs, Arduino microcontrollers, and Creative Commons.',
            'Rapid growth of citizen Wikipedia and multilingual open encyclopedias.',
          ],
          lumiNote:
            '2006–2015 Era: it all began with communities refusing to lock knowledge away — the foundation of our entire museum!',
        },
        {
          id: '2016-2026',
          period: '2016–2026',
          milestoneYear: '2016 → 2026',
          badge: 'Shift & Sobriety',
          title: 'The Citizen Turning Point',
          summary:
            'Youth climate mobilization, clever low-tech movements, universal web accessibility standards, and the arrival of the first frugal AI systems.',
          highlights: [
            'Rise of low-tech networks built around repairability and local resilience.',
            'Web accessibility standards (WCAG, keyboard navigation, RTL & screen readers).',
            '20th Night of Info (2026): the accidental prompt that opens our window to 2046.',
          ],
          lumiNote:
            '2016–2026 Era: Nuitudiants evolved from quick prototypes to ethical, accessible, and frugal design!',
        },
        {
          id: '2027-2036',
          period: '2027–2036',
          milestoneYear: '2036',
          badge: 'Living Engineering',
          title: 'Age of Biomimicry & Concours Lépine',
          summary:
            'Self-healing living materials, sponge cities capturing storm rainfall, and shared neighborhood solar micro-grids.',
          highlights: [
            'Vegetated sponge cities cutting urban heat islands by 4 °C without AC.',
            'A new wave of Concours Lépine-style pocket water and energy inventors.',
            'Resilient neighborhood solar micro-grids weathering heatwaves and outages.',
          ],
          lumiNote:
            '2027–2036 Era: instead of fighting living ecosystems, engineers began copying them and celebrating clever simplicity.',
        },
        {
          id: '2037-2046',
          period: '2037–2046',
          milestoneYear: '2046',
          badge: '2046 Horizon',
          title: 'Intelligent Symbiosis',
          summary:
            'Open-source preventive health, instant on-device universal translation, and scientific revival of ancestral architecture and agriculture.',
          highlights: [
            'Open medical diagnostics and adaptive locally printed prosthetics.',
            'Offline universal translation bridging spoken, written, and sign languages.',
            'Reuniting ancestral wisdom (raw earth, qanats, agroforestry) with lean sensors.',
          ],
          lumiNote:
            '2037–2046 Horizon: in 2046, true progress does not erase the past — it marries timeless wisdom with frugal tech!',
        },
      ],
    },
    moodLab: {
      eyebrow: '02 · Thematic Halls & Museum Cartels',
      title: 'Four halls and sixteen landmark artifacts from 2006 to 2046.',
      subtitle:
        'Browse complete museum cartels across Permanent Exhibitions, Ephemeral Exhibitions (2046 fragile memories), and Curiosity Collections. Every piece unlocks an exclusive Lumi commentary.',
      easterEggButton: 'Secret 2046 Artifact',
      activeBadge: 'Active',
      xpBadge: '+5 XP',
      quote: (text) => `“${text}”`,






      filterLabel: 'Filter by exhibition type',
      filters: {
        all: 'All',
        permanent: 'Permanent Exhibition',
        ephemeral: 'Ephemeral Exhibition (2046 Fragile Memory)',
        curiosity: 'Curiosity Collection',
      },
      filterReplies: {
        all: 'Here are all 16 preserved artifacts between 2006 and 2046 across our 4 thematic halls!',
        permanent: 'Permanent Exhibitions: durable breakthroughs that endured from 2006 to 2046.',
        ephemeral: 'Ephemeral Exhibitions: hurry, these 2046 fragile memories are fading! Click to lock them in.',
        curiosity: 'Curiosity Collections: brilliant lab accidents and unexpected finds from 2046!',
      },
      roomAllLabel: 'All Halls',
      exhibitCount: (count) => `${count.toLocaleString('en')} exhibits`,
      roomReplies: {
        all: 'Panoramic view across all 4 halls and 16 cartels of the Museum (2006–2046).',
        'salle-1': 'Hall I: welcome to the eccentric inventors and Concours Lépine laureates (2006–2046)!',
        'salle-2': 'Hall II: home to Open Commons, citizen Wikipedia, and 20 Night of Info editions!',
        'salle-3': 'Hall III: local micro-grids, printable prosthetics, sponge cities, and universal inclusion!',
        'salle-4': 'Hall IV: happy accidents, lucky lab mistakes, and 2046 curiosities!',
      },
      exhibitionBadges: {
        permanent: 'Permanent Exhibition',
        ephemeral: 'Ephemeral · 2046 Fragile Memory',
        curiosity: 'Curiosity Collection',
      },
      cartelLabels: {
        inventory: 'Archive ID',
        year: 'Year',
        origin: 'Inventor / Collective',
        status: 'Status',
        impact: 'Human Impact',
      },
      listenLumiButton: 'Listen to Lumi’s commentary',
      rooms: [
        {
          id: 'salle-1',
          code: 'WING 01',
          title: 'Eccentric Inventors & Concours Lépine (2006–2046)',
          origin: 'Clever everyday inventions',
        },
        {
          id: 'salle-2',
          code: 'WING 02',
          title: 'Passionate Collectives & Open Commons',
          origin: '20 years of digital creativity, free software & mutual aid',
        },
        {
          id: 'salle-3',
          code: 'WING 03',
          title: 'Committed Teams: Climate, Solidarity & Accessibility',
          origin: 'Concrete breakthroughs for inclusion and sobriety',
        },
        {
          id: 'salle-4',
          code: 'WING 04',
          title: 'Happy Accidents & Curiosity Collections',
          origin: 'Discoveries born from a brilliant lab mistake',
        },
      ],
      exhibits: [
        {
          id: 'ex-condenseur',
          inventoryCode: 'INV-2034-LP01',
          roomId: 'salle-1',
          exhibitionType: 'permanent',
          year: '2034',
          origin: 'Mediterranean Lépine Workshop & Citizen FabLabs',
          title: 'Pocket Solar Dew Condenser',
          summary:
            'Foldable Concours Lépine-inspired case lined with a micro-textured membrane inspired by desert beetles. It harvests clean drinking water from morning humidity with zero grid connection or disposable filters, fitting inside a student backpack.',
          impact: 'Up to 2 liters of pure water every morning in remote rural regions.',
          lumiStory: 'Hall I (2034): born on a Concours Lépine booth, this pocket condenser yields 2 liters of pure water every morning without a single watt from the grid!',
          mood: 'happy',
        },
        {
          id: 'ex-tuile',
          inventoryCode: 'INV-2039-LP04',
          roomId: 'salle-1',
          exhibitionType: 'ephemeral',
          year: '2039',
          origin: 'Independent Northern Brickmakers & Ceramicists',
          title: 'Depolluting Vegetal Roof Tile',
          summary:
            'Low-fired porous ceramic tile colonized by hardy native mosses that survive both frost and heatwaves. Fitted onto existing rooftops without heavy framing, it traps urban fine particulates while absorbing storm rainwater.',
          impact: 'Measured 4 °C drop under urban roofs with zero mechanical air conditioning.',
          lumiStory: 'Fragile 2039 memory: an eccentric inventor paired local clay with mosses to cool cities by 4 °C naturally!',
          mood: 'thinking',
        },
        {
          id: 'ex-clavier',
          inventoryCode: 'INV-2029-LP07',
          roomId: 'salle-1',
          exhibitionType: 'curiosity',
          year: '2029',
          origin: 'Nuitudiant Collective & Jura Watchmakers',
          title: 'Self-Powered Mechanical Keyboard',
          summary:
            'Every keystroke actuates a piezoelectric micro-generator modeled after vintage automatic watches. An ultra-durable supercapacitor stores typing pulses to transmit over low-energy radio with zero lithium battery.',
          impact: 'Zero chemical batteries and unlimited runtime for coders and field reporters.',
          lumiStory: 'Curiosity Collection (2029): built for all-nighters with no charger! The faster you type, the stronger it powers itself.',
          mood: 'celebrating',
        },
        {
          id: 'ex-frigo-argile',
          inventoryCode: 'INV-2032-LP11',
          roomId: 'salle-1',
          exhibitionType: 'permanent',
          year: '2032',
          origin: 'Frugal Engineers & Sahel-Arras Potters',
          title: 'Modular Evaporative Raw-Earth Cooler',
          summary:
            'Modular reinvention of the ancient pot-in-pot cooler paired with a passive brass humidity dial. Crafted locally from porous clay and damp sand, it keeps heat-sensitive vaccines and produce cool without compressors or refrigerants.',
          impact: '65% reduction in food and medical spoilage at off-grid clinics.',
          lumiStory: 'Hall I (2032): ancestral terracotta wisdom meets a low-tech brass gauge honored at Concours Lépine!',
          mood: 'happy',
        },
        {
          id: 'ex-wikipedia',
          inventoryCode: 'INV-2006-CM01',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2006–2046',
          origin: 'Volunteer Editors & Kiwix Offline Project',
          title: 'Citizen Wikipedia & Knowledge Commons',
          summary:
            'Forty years of community-verified, cited, and translated knowledge spanning more than 300 spoken and regional languages. By 2046, the entire encyclopedia fits onto solar micro-libraries deployed in rural schools and relief vessels.',
          impact: 'Free, ad-free universal access to shared scientific and cultural heritage.',
          lumiStory: 'Hall II (2006–2046): living proof that millions of volunteers can build humanity’s largest shared knowledge commons!',
          mood: 'happy',
        },
        {
          id: 'ex-ndi',
          inventoryCode: 'INV-2026-CM02',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2006–2026',
          origin: '20 Generations of Nuitudiants & Mentors',
          title: '20 Night of Info Editions & Free Software',
          summary:
            'Twenty years of students, designers, and nonprofits building open civic tools together in a single overnight sprint. From early Arduino experiments to modern open-source stacks, their prototypes nurtured a vibrant solidarity tech ecosystem.',
          impact: 'Over 10,000 open projects and hundreds of civic utilities shipped before sunrise.',
          lumiStory: 'Hall II (20th Edition): on this historic 2026 night our wild AI prompt opened the window to 2046 — now it is your turn to inspire the future!',
          mood: 'celebrating',
        },
        {
          id: 'ex-mesh',
          inventoryCode: 'INV-2041-CM06',
          roomId: 'salle-2',
          exhibitionType: 'ephemeral',
          year: '2041',
          origin: 'Ham Radio Collectives & Citizen LoRa Mesh',
          title: 'Offline Community Mesh Networks',
          summary:
            'Ultra-low-power community beacons mounted on rooftops, schools, and bell towers to relay weather alerts and local aid. Even when subsea fiber cables or cloud servers go dark, neighborhood coordination stays alive.',
          impact: 'Unbroken civic relief coordination during major storms and outages.',
          lumiStory: 'Fragile 2041 memory: one tiny solar node on a balcony keeps an entire town connected with zero cloud dependency!',
          mood: 'alert',
        },
        {
          id: 'ex-repair-cafe',
          inventoryCode: 'INV-2028-CM09',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2028',
          origin: 'International Repair Café & Makerspace Network',
          title: 'Universal Open Repairability Passport',
          summary:
            'Public registry gathering schematics, 3D-printable spare parts, and illustrated diagnostic guides for everyday devices. Every public or household appliance carries a laser-etched QR pointing to its perpetual teardown manual.',
          impact: 'Average hardware lifespan multiplied by 3.5 between 2026 and 2046.',
          lumiStory: 'Hall II (2028): planned obsolescence lost the battle the day repair schematics became an open public common!',
          mood: 'thinking',
        },
        {
          id: 'ex-microgrid',
          inventoryCode: 'INV-2036-EQ01',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2036',
          origin: 'Neighborhood Energy Cooperatives',
          title: 'Local Solidarity Energy Micro-Grids',
          summary:
            'Lean-algorithm neighborhood power loops connecting school solar roofs, mechanical flywheels, and clinics. Daytime surpluses automatically support vulnerable households locally without long-distance line losses.',
          impact: '78% local energy autonomy and fourfold drop in grid transmission losses.',
          lumiStory: 'Hall III (2036): no more wasting electricity across thousand-kilometer wires — neighborhoods balance clean power right next door!',
          mood: 'happy',
        },
        {
          id: 'ex-prothese',
          inventoryCode: 'INV-2031-EQ04',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2031',
          origin: 'Open Biomedical Teams e-Nable 2030',
          title: 'Open-Source Adaptive Printable Prosthetics',
          summary:
            'Free parametric blueprints enabling any local workshop to print lightweight hands and forearms from recycled biopolymers. Adjustable hinges expand as children grow instead of requiring costly full replacements.',
          impact: '40x cost reduction and local delivery in under 3 hours.',
          lumiStory: 'Hall III (2031): committed teams publish open designs that restore autonomy and smiles to children worldwide.',
          mood: 'celebrating',
        },
        {
          id: 'ex-traduction',
          inventoryCode: 'INV-2044-EQ08',
          roomId: 'salle-3',
          exhibitionType: 'ephemeral',
          year: '2044',
          origin: 'Universal Accessibility Consortium & Open Linguists',
          title: 'Instant Inclusive Universal Translation',
          summary:
            'Compact on-device engine running on low-voltage processors to translate speech, RTL/LTR text, and sign-language avatars simultaneously. Medical and civic conversations never leave the user’s device.',
          impact: 'Zero linguistic or sensory barriers in schools, clinics, and city halls.',
          lumiStory: 'Fragile 2044 memory: in 2046 everyone communicates in French, English, Arabic, or sign language locally with full privacy!',
          mood: 'thinking',
        },
        {
          id: 'ex-ville-eponge',
          inventoryCode: 'INV-2037-EQ12',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2037',
          origin: 'Hydrological Urbanists & Resident Collectives',
          title: 'Sponge Cities & Revived Ancestral Qanats',
          summary:
            'Reimagining sealed asphalt avenues as permeable bioswales inspired by ancient Persian qanats and courtyard oases. Rainwater filters through plant roots into cool underground cisterns for summer irrigation.',
          impact: '70% reduction in flash floods and self-sufficient urban food gardens.',
          lumiStory: 'Hall III (2037): 2046 cities drink the rain instead of flushing it away — uniting ancient hydrology with modern ecology!',
          mood: 'happy',
        },
        {
          id: 'ex-cicatrisant',
          inventoryCode: 'INV-2038-HZ02',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2038',
          origin: 'Soft Materials Lab (Happy Mistake)',
          title: 'Self-Healing Bio-Polymer Materials',
          summary:
            'Discovered when a researcher accidentally left an algae sample beside a miscalibrated humidity sensor over a weekend. Exposed to ambient air and gentle daylight, its hydrogen bonds seamlessly weld cracks shut with zero heat or glue.',
          impact: 'Device casings, seals, and water pipes self-repair within hours.',
          lumiStory: 'Hall IV (2038): a Friday evening lab oversight gifted Humanity materials that heal themselves like tree bark!',
          mood: 'thinking',
        },
        {
          id: 'ex-biolum',
          inventoryCode: 'INV-2045-HZ05',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2045',
          origin: 'Marine Biologists & Night Sky Planners',
          title: 'Zero-Electricity Urban Bioluminescence',
          summary:
            'Born from a marine culture forgotten in a dark cupboard that responded to evening air currents. Encapsulated in recycled glass bollards fed by rainwater, safe microalgae cast a gentle turquoise glow along bike lanes.',
          impact: 'Zero-watt night lighting safe for pollinators and starry skies.',
          lumiStory: 'Curiosity Collection (2045): by 2046, peaceful coastal alleys glow softly with zero electric waste!',
          mood: 'celebrating',
        },
        {
          id: 'ex-calculette',
          inventoryCode: 'INV-2042-HZ07',
          roomId: 'salle-4',
          exhibitionType: 'ephemeral',
          year: '2042',
          origin: '2006–2046 Museum Software Archivist',
          title: 'Frugal Compression from a Retro Bug',
          summary:
            'While restoring a 2006 pocket calculator emulator, a developer noticed an unexpected integer overflow creating an unusually tight data pattern. That fluke became an open codec compressing maps and museum records by 92%.',
          impact: 'Massive server footprint cuts and smooth archive browsing on slow networks.',
          lumiStory: 'Fragile 2042 memory: who knew a quirky 2006 overflow bug would shrink cultural archives across 2046?',
          mood: 'alert',
        },
        {
          id: 'ex-sourdine',
          inventoryCode: 'INV-2040-HZ10',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2040',
          origin: 'Acoustic Luthiers & Sound Engineers',
          title: 'Silent Organ-Geometry Acoustic Window',
          summary:
            'From a misprinted inverted loudspeaker prototype came a cellular lattice that cancels harsh traffic frequencies while letting birdsong and human voices pass cleanly through. It now equips schools and hospitals.',
          impact: 'Urban calm restored without airtight sealing or electrical noise cancellation.',
          lumiStory: 'Hall IV (2040): even 3D-printing blunders turn into breakthroughs when teams stay curious!',
          mood: 'happy',
        },
      ],
      savedExhibitBadge: 'Commentary heard',
      exploreExhibitBadge: 'Archive ready',
      expressionsTitle: 'Lumi’s Moods (Museum Curator)',
      expressionsSubtitle: 'Test Lumi’s 6 SVG expressions directly or make her speak.',
    },
    challenge: {
      eyebrow: '03 · Trail “Curator of the Future (2006–2046)”',
      title: 'Five curatorial trials to seal before dawn.',
      subtitle:
        'Test your knowledge across all 4 halls, 2036 biomimicry, revived ancestral wisdom, and universal accessibility. Lumi explains and fixes errors live.',
      progressAria: 'Curator trail progress',
      scoreStatus: (count) =>
        `Memory stabilized · ${count} saved ${count === 1 ? 'memory' : 'memories'}`,
      questionHeader: (index, category) => `Memory ${index} · ${category}`,
      answersAria: 'Answers',
      seeRecap: 'View summary',
      nextQuestion: 'Next memory',
      recapItemPrefix: (index) => `M${index}`,
      bonusClaimed: 'Memory bonus claimed',
      claimBonus: 'Seal summary (+50 XP)',
      replay: 'Replay trail',
      correctFeedbackSay: (explanation) => `${explanation} (+35 XP)`,
      recapSay: (correct, total, rankTitle) =>
        `Trail complete: ${correct}/${total} memories saved. Title earned: ${rankTitle}.`,
      bonusSay: (correct, total, rankTitle) =>
        `Archives stabilized: ${correct}/${total}, title ${rankTitle}. +50 XP bonus.`,
      resetSay: (total) =>
        `Trail reset. Restarting at memory 1/${total}.`,
      ranks: {
        perfect: {
          title: 'Grand Curator of 2046',
          detail:
            'Every memory from 2006 to 2046 is intact. Future generations thank you!',
        },
        high: {
          title: 'Guardian of the Commons',
          detail:
            'Strong temporal recall. One more detail and the full collection is saved.',
        },
        mid: {
          title: 'Temporal Pathfinder',
          detail:
            'Core milestones are safe. Revisit the 4 halls with Lumi to sharpen the rest.',
        },
        starter: {
          title: 'Night Apprentice',
          detail:
            'The 2046 memories are still fragile. Replay the trail to stabilize them!',
        },
      },
      questions: [
        {
          orderIndex: 1,
          category: 'Future Concours Lépine',
          question:
            'In Hall I (Eccentric Inventors & Concours Lépine 2006–2046), which clever device harvests water without grid power?',
          options: [
            'A diesel-cooled 8K video server',
            'The pocket solar dew condenser',
            'An always-on ad billboard',
          ],
          correctIndex: 1,
          explanation:
            'Spot on! The pocket solar dew condenser (2034) captures lean Concours Lépine ingenuity.',
          xpReward: 35,
        },
        {
          orderIndex: 2,
          category: 'Passionate Collectives',
          question:
            'How did Hall II’s passionate collectives shape digital culture from 2006 to 2046?',
          options: [
            'Through free software, citizen Wikipedia, and 20 Night of Info editions of mutual aid',
            'By locking away all public knowledge',
            'By deleting technical documentation',
          ],
          correctIndex: 0,
          explanation:
            'Nice! Open commons and Nuitudiant solidarity built durable shared tools.',
          xpReward: 35,
        },
        {
          orderIndex: 3,
          category: 'Happy Accidents & Curiosities',
          question:
            'Which Hall IV breakthrough was born from a lucky lab mistake around 2045?',
          options: [
            'Zero-electricity urban bioluminescence and self-healing materials',
            'A 4 GB video file for a single button',
            'Hardcoding secret keys in the browser',
          ],
          correctIndex: 0,
          explanation:
            'Exactly! Serendipity and happy lab accidents delivered living light with zero wasted watts.',
          xpReward: 35,
        },
        {
          orderIndex: 4,
          category: 'Biomimicry & 2046 Wisdom',
          question:
            'Between 2027 and 2046, how did cities unite modern science with revived ancestral wisdom?',
          options: [
            'By paving every street with impermeable concrete',
            'Through sponge cities, passive raw-earth cooling, and self-healing materials',
            'By removing all urban trees',
          ],
          correctIndex: 1,
          explanation:
            'Right! The 2037–2046 symbiosis pairs timeless frugal techniques with open biomimicry.',
          xpReward: 35,
        },
        {
          orderIndex: 5,
          category: 'Accessibility & Committed Teams',
          question:
            'In Hall III and this museum, what ensures every visitor can explore 2006–2046 achievements?',
          options: [
            'Blocking keyboard navigation and blaring sound continuously',
            'Combining lean SVG, FR/EN/AR translation, keyboard controls, and user control over the mascot',
            'Removing contrast and hiding form labels',
          ],
          correctIndex: 1,
          explanation:
            'Great! Universal inclusion, quiet/mute controls, and frugal SVG make the museum sustainable for everyone.',
          xpReward: 35,
        },
      ],
    },
    ecoForm: {
      eyebrow: '04 · Time Capsule “Add an Achievement to the Museum (2006–2046)”',
      title: 'Record an achievement before the memory fades.',
      subtitle:
        'Submit an invention, discovery, or human adventure into the Time Capsule and see it appear in the live gallery alongside curated archives. Lumi dodges and fixes errors (+50 XP).',
      projectLabel: 'Name of the invention / discovery / human adventure',
      projectPlaceholder: 'e.g. Solar Dew Condenser 2046',
      projectErrorEmpty: 'Invention or discovery name is required.',
      projectErrorShort: 'At least 3 characters are required to record this achievement.',
      projectIssueName: 'Invention name (min. 3 chars)',
      projectSample: 'Depolluting Vegetal Tile 2046',
      emailLabel: 'Curator / visitor email',
      emailPlaceholder: 'curator@museum-2046.org',
      emailErrorEmpty: 'Curator / visitor email is required.',
      emailErrorInvalid: 'Invalid email format (e.g. curator@museum-2046.org).',
      emailIssueName: 'Valid curator email',
      emailSample: 'lumi-curator@cesi-arras.fr',
      goalLabel: 'Museum category',
      goalPlaceholder: 'Choose a museum hall / category...',
      goalErrorEmpty: 'Please select a museum category.',
      goalIssueName: 'Museum category',
      goals: [
        { value: 'savants-lepine', label: 'Eccentric Inventors & Concours Lépine' },
        { value: 'collectifs-passionnes', label: 'Passionate Collectives' },
        { value: 'equipes-engagees', label: 'Committed Teams' },
        { value: 'hasard-insolite', label: 'Happy Accidents & Curiosities' },
      ],
      submitButton: 'Seal in Time Capsule (+50 XP)',
      submittedTitle: 'Achievement sealed in the 2006–2046 Museum!',
      submittedSubtitle: 'Your memory has been saved to the Time Capsule and added to the gallery (+50 XP).',
      savedCloudLabel: 'Archived in Supabase',
      resetForm: 'Record another achievement',
      galleryTitle: 'Recent Contributions Gallery',
      gallerySubtitle: 'Visitor-submitted breakthroughs and flagship 2006–2046 archive examples.',
      galleryVisitorBadge: 'Visitor entry',
      galleryCuratorBadge: 'Museum Archive',
      sampleGallery: [
        {
          projectName: 'Connected Raw-Earth Cooling Wells',
          goal: 'savants-lepine',
          note: 'Passive summer classroom cooling blending Saharan heritage architecture with low-tech humidity gauges.',
          contributor: 'Eco-Builders Team · Arras',
          year: '2035',
        },
        {
          projectName: 'Open Seed-Wiki & Polyculture Commons',
          goal: 'collectifs-passionnes',
          note: 'Open database of 4,200 drought-resilient heirloom seeds translated into 38 local languages.',
          contributor: 'Open Seeds Collective',
          year: '2031',
        },
        {
          projectName: 'Washable Conductive Algae Ink',
          goal: 'hasard-insolite',
          note: 'Discovered by chance in a student lab to print biodegradable circuits on recycled paper.',
          contributor: 'Bio-Print Lab · Night of Info',
          year: '2043',
        },
      ],
    },
    footer: {
      brandTitle: 'Lumi — Museum of Achievements (2006–2046)',
      description:
        '20th Night of Info 2026: a Heritage & Future museum that stays living, lean, and accessible while preserving human achievements between 2006 and 2046.',
      quickNavHeading: 'Museum Map',
      quickLinks: {
        hero: 'Hall 2006–2046',
        timeline: 'Timeline 2006–2046',
        moods: 'The 4 Halls',
        challenge: 'Curator Trail',
      },
      wakeTalkButton: 'Ask Lumi (Curator)',
      teamHeading: 'Night of Info & Team',
      teamNote: 'Built during the 20th edition of Night of Info 2026.',
      teamCredits:
        'Night of Info 2026 Team · Leader: Bou Oubeid Zein El Abidine · Challenge “Compagnons d’interface d’antan” — CESI Arras',
      ecoBadge: '100% SVG • Sobriety & Accessibility 2006–2046',
      backToTop: 'Back to Welcome Hall',
      copyright: '© 2026 NDI Team • Museum 2006–2046 & Lumi',
      tagline: 'Memories preserved until dawn ✨',
    },
    widget: {
      asideAria: 'Lumi interactive assistant',
      levelUnlocked: (level) => `Level ${level} unlocked`,
      muteTitle: 'Enable sounds',
      unmuteTitle: 'Mute sounds',
      muteAria: 'Enable sounds and auto-reactions',
      unmuteAria: 'Enable quiet mute mode',
      collapseTitle: 'Minimize (Esc)',
      collapseAria: 'Minimize Lumi dialog panel',
      collapseLabel: 'Minimize',
      completeTypingAria: "Show Lumi's full message immediately",
      messageAria: "Lumi's message",
      flashQuizTitle: 'Flash Quiz',
      closeQuiz: 'Close',
      quizProgressAria: 'Flash quiz progress',
      quizPerfect: 'Flawless! Lumi awards you the Flash Badge.',
      quizGoodTry:
        'Nice try! Reading the explanations is the best way to level up.',
      replayQuiz: 'Play again',
      seeScore: 'View score',
      nextQuestion: 'Next question',
      actions: {
        help: 'Help',
        challenge: 'Challenge',
        tip: 'Tip',
        quiz: 'Quiz',
      },
      ai: {
        questionPlaceholder: 'Ask Lumi about the 2006–2046 Museum...',
        sendAria: 'Send question to Lumi',
        inventionButton: '✨ 2046 Invention Idea',
        thinkingLabel: 'Lumi is thinking...',
        modeConnected: 'AI Connected',
        modeLocal: 'Local Mode',
        localChatReplies: [
          'Between 2006 and 2046, our 4 halls show how eccentric Concours Lépine inventors, open collectives, committed teams, and happy accidents built a wiser world.',
          '2046 Memory: in Hall IV, zero-electricity urban bioluminescence lights up streets — born from a happy laboratory mistake!',
          'Curator tip: check Ephemeral Exhibitions before they fade, and seal your own breakthrough in the Time Capsule (#eco-form)!',
        ],
        localInventions: [
          {
            projectName: 'Pocket Solar Dew Condenser 2046',
            goal: 'savants-lepine',
            reply:
              '2046 idea (Hall I — Concours Lépine): “Pocket Solar Dew Condenser 2046” — pre-filled in the Time Capsule!',
          },
          {
            projectName: 'Solidarity Mesh Network 2046',
            goal: 'collectifs-passionnes',
            reply:
              '2046 idea (Hall II — Passionate Collectives): “Solidarity Mesh Network 2046” — pre-filled in the Time Capsule!',
          },
          {
            projectName: 'Zero-Watt Bioluminescence 2046',
            goal: 'hasard-insolite',
            reply:
              '2046 idea (Hall IV — Happy Accidents): “Zero-Watt Bioluminescence 2046” — pre-filled in the Time Capsule!',
          },
        ],
      },
      quizStartSay: 'Ready for a flash quiz? One question at a time.',
      quizCorrectSay: (explanation) => `Well played! +25 XP — ${explanation}`,
      quizWrongSay: (explanation) => `Oops! ${explanation}`,
      quizFinishedSay: (score, total) =>
        `Flash quiz complete: ${score}/${total}. Replay anytime!`,
      quizReplaySay: 'Restarting the flash quiz. First question!',
      xpProgressAria: 'Experience progress',
      dockCollapseAria: 'Minimize Lumi',
      dockOpenAria: (level, unread) =>
        `Open Lumi, level ${level}${unread ? ', new message' : ''}`,
      settingsTitle: 'Lumi Settings',
      settingsAria: 'Open or close Lumi settings',
      backToChat: 'Back',
      silenceOneClick: 'Silence',
      silenceOneClickAria: 'Silence and minimize Lumi in 1 click',
      intrusionLabel: 'Intrusion level',
      reducedMotionLabel: 'Reduced motion',
      reducedMotionHint: 'Disables continuous animations',
      lockPositionLabel: 'Lock position',
      lockPositionHint: 'Disables automatic dodging',
      resetPositionButton: 'Reset position',
      dragHandleAria: 'Move Lumi (drag or use arrow keys)',
      keyboardShortcut: 'Alt + L: open chat or minimize Lumi',
      dragHint: 'Drag or use arrow keys to move',
      lockedBadge: 'Locked',
      dodgedStatus: 'Lumi moved aside to keep your active area clear.',
      clippyBanner: '📎 Clippy Mode · Parody Assistant',
      languageLabel: 'Language',
      quizBank: [
        {
          question:
            'In Hall I (Concours Lépine 2006–2046), which roof tile cools buildings without air conditioning?',
          options: [
            'An LED billboard tile',
            'The depolluting vegetal roof tile',
            'An outdoor thermal heater',
          ],
          correctIndex: 1,
          explanation:
            'Spot on! The depolluting vegetal tile combines porous ceramic with natural mosses.',
        },
        {
          question:
            'Which hall celebrates free software, citizen Wikipedia, and 20 editions of Night of Info?',
          options: [
            'Hall II · Passionate Collectives & Open Commons',
            'Hall IV · Happy Accidents',
            'Hall I · Concours Lépine',
          ],
          correctIndex: 0,
          explanation:
            'Right! Hall II honors 20 years of collective digital creativity and mutual aid.',
        },
        {
          question:
            'Why is urban bioluminescence (2045) showcased in Hall IV?',
          options: [
            'Because it requires a dedicated nuclear plant',
            'Because it emerged from a happy lab mistake and glows with zero electricity',
            'Because it only works in MP4 videos',
          ],
          correctIndex: 1,
          explanation:
            'Exactly! Lucky lab accidents are part of our 2046 Curiosity Collections.',
        },
      ],
    },
  },

  ar: {
    dir: 'rtl',
    meta: {
      title: 'لومي — متحف إنجازات البشرية (2006–2046) | ليلة المعلومات 2026',
    },
    lumi: {
      name: 'لومي',
      initialMessage:
        'مرحباً بكم في متحف إنجازات البشرية (2006–2046)! ذكرياتنا من المستقبل تتلاشى بالفعل: لنستكشف القاعات الأربع معاً!',
      languageChanged:
        'تم تفعيل اللغة العربية! لومي مستعد لحفظ ذكريات 2006–2046 معكم حتى الفجر!',
      mutedMessage:
        'تم تفعيل الوضع الصامت والهادئ. سأبقى في زاويتي دون إزعاجكم.',
      unmutedMessage:
        'تمت إعادة تفعيل الصوت والوضع التفاعلي! أنا أستمع إليكم من جديد.',
      levelUp: (level, xp) =>
        `تعزيز الذاكرة! بلغت المستوى ${level} (${xp} XP)! أرشيفات 2006–2046 أصبحت أكثر وضوحاً!`,
      fallbackEvent: (eventName) =>
        `تم التقاط الحدث "${eventName}"! لومي يحرس الأرشيف الزمني للمتحف.`,
      tips: [
        'أرشيف 2006–2046: في عام 2046 تعتمد البشرية الترشيد الذكي — مثل هذا المتحف المصنوع من SVG خفيف دون فيديو ثقيل.',
        'القاعة الأولى (كونكور ليبين): مكثّف الندى الشمسي الجيبي والبلاط النباتي يثبتان أن البساطة الذكية تتفوق على الهدر.',
        'القاعة الثانية (المشاع المفتوح): منذ 2006، أثبتت 20 دورة من ليلة المعلومات والبرمجيات الحرة قوة العمل الجماعي.',
        'القاعة الثالثة (الفرق الملتزمة): الشبكات المحلية والأطراف القابلة للطباعة والترجمة الفورية تجعل التقدم متاحاً للجميع.',
        'القاعة الرابعة (الصدف السعيدة): الإضاءة الحيوية الحضرية دون كهرباء وُلدت من خطأ مختبري سعيد!',
        'أمان Supabase: لا تضع مفتاح service_role في جهة العميل أبداً، استخدم دائماً RLS مع anon key.',
      ],
      sectionHelp: {
        hero: 'أنت في بهو الاستقبال (2006–2046)! عدنا من 2046 وذكرياتنا تتلاشى: انقر على «أيقظ لومي» أو استكشف القاعات الأربع.',
        timeline:
          'أهلاً بكم في الخط الزمني التفاعلي 2006 ← 2046! انقر على كل عقد لتسمع كيف حوّلت البشرية التحديات إلى إنجازات.',
        moods:
          'في القاعات الأربع للمتحف، صفِّ حسب المعرض الدائم أو المؤقت أو المجموعة الغريبة، واقرأ البطاقة المتحفية الكاملة لكل قطعة.',
        challenge:
          'هذا مسار «أمين متحف المستقبل»! أجب عن الأسئلة الخمسة لتثبيت اكتشافات 2006–2046.',
        'eco-form':
          'في كبسولة الزمن، سجّل اختراعاً أو إنجازاً إنسانياً (2006–2046) واستعرض معرض المساهمات الحديثة (+50 XP)!',
        architecture:
          'الأرشيف التقني: Zustand يدير الذاكرة، Framer Motion يحرّك لومي، وSupabase يحفظ الإنجازات.',
        'a-propos':
          'مخرج المتحف: تجدون هنا اعتمادات فريق ليلة المعلومات 2026 (CESI Arras) والتزامنا بالتصميم البيئي.',
        general:
          'أنا لومي، أمينة متحف 2006–2046. اسألني أي سؤال أو استخدم الاختصارات أدناه!',
      },
      events: {
        welcome:
          'مرحباً بكم في متحف إنجازات البشرية (2006–2046)! عدنا من 2046، لننقذ هذه الذكريات قبل أن تتلاشى!',
        section_hero:
          'بهو الاستقبال 2006–2046! عدنا قبل دقائق من النسخة العشرين، لنثبّت الذاكرة الزمنية للمتحف معاً.',
        section_timeline:
          'الخط الزمني التفاعلي 2006 ← 2046! استكشف أربعة عقود من المشاع المفتوح إلى تكافل عام 2046.',
        section_moods:
          'تم رصد قاعات المتحف! اقرأ البطاقات المتحفية الـ 16 عبر المخترعين والمجموعات الشغوفة والفرق الملتزمة والصدف السعيدة.',
        section_challenge:
          'مسار «أمين متحف المستقبل»! أجب عن الأسئلة الخمسة حول اكتشافات 2006–2046.',
        'section_eco-form':
          'كبسولة الزمن مفتوحة! أضف إنجازاً (2006–2046) وتصفّح معرض المساهمات الحديثة (+50 XP).',
        section_architecture:
          'قسم الهيكلة: Zustand يدير ذاكرة المتحف، Framer Motion يحرّك لومي، وSupabase يوثّق المدخلات.',
        'section_a-propos':
          'وصلتم إلى مخرج المتحف! لومي يبقى 100% SVG خفيفاً ومتاحاً لإلهام المشاركين حتى الفجر.',
        mascot_clicked:
          'أهلاً بالزائر الفضولي! اسألني عن متحف 2006–2046 أو أنشئ فكرة اختراع لكبسولة الزمن!',
        mascot_wakeup:
          'تمت معايرة الذاكرة الزمنية 2046! لومي مستعدة لإرشاد المشاركين عبر قاعات المتحف الأربع.',
        challenge_success:
          'تم حفظ الذكرى! فريقكم يثبّت أرشيفات 2006–2046 ويحصل على مكافأة XP!',
        challenge_fail:
          'الذكرى ما زالت ضبابية! لا تقلق: استخدم زر التصحيح أو جرّب المرحلة التالية.',
        defi_nuit_info:
          'مهمة النسخة العشرين: جمع إنجازات 2006–2046 بشكل عاجل لإرشاد الطلبة وإلهام الأجيال قبل الثامنة صباحاً!',
        idle_sleep:
          'Zzz... سكون زمني في المتحف. انقر عليّ لمواصلة استكشاف 2006–2046!',
        night_owl_easter_egg:
          'تم فتح الأرشيف السري 2046! الساهرون في ليلة المعلومات يحصلون على نظرة لومي الذهبية.',
      },
      clippyEvents: {
        activated:
          '📎 يبدو أنك فعّلت وضع كليبي في متحف 2006–2046! سأرافقك في كل قاعة. هل تريد مساعدة؟',
        section_hero:
          '📎 يبدو أنك وصلت للتو من عام 2046 إلى بهو الاستقبال! هل تريد إيقاظ لومي أو استكشاف القاعات الأربع؟',
        section_timeline:
          '📎 يبدو أنك تتصفح الخط الزمني 2006 ← 2046! انقر على أي عقد لتثبيت أرشيفه التاريخي!',
        section_moods:
          '📎 يبدو أنك تتفحص البطاقات المتحفية الـ 16! انقر على «استمع لتعليق لومي» على أي قطعة!',
        section_challenge:
          '📎 يبدو أنك تخوض مسار أمين متحف المستقبل! لا تقلق، إذا فاتك تفصيل من 2046 يمكنني إصلاحه لك!',
        'section_eco-form':
          '📎 يبدو أنك تختم إنجازاً في كبسولة الزمن! هل تحتاج إلى مساعدة لتمرير النموذج؟',
        'section_a-propos':
          '📎 يبدو أنك مرّرت إلى مخرج المتحف! تنحّيت جانباً لتقرأ براحة — هل تود الصعود للأعلى؟',
        idle_sleep:
          '📎 دق دق! 30 ثانية دون نقر. يبدو أن ذاكرة 2046 تومض — هل نفتح كبسولة الزمن؟',
        challenge_success:
          '📎 أحسنت! يبدو أنك أنقذت هذه الذكرى من 2046! هل ننتقل للمرحلة التالية؟',
        challenge_fail:
          '📎 عفواً! يبدو أن هذه الذكرى تتلاشى! هل تريد أن أصلحها لك الآن؟',
        mascot_clicked:
          '📎 هل تحتاج إلى أمينة متحف كلاسيكية؟ اسألني عن متحف 2006–2046 أو ابدأ الاختبار السريع!',
        mascot_wakeup:
          '📎 تمت معايرة وضع كليبي للنسخة 20 من ليلة المعلومات! هيا إلى القاعات الأربع من 2006 إلى 2046!',
      },
      intrusionChanged: {
        muted: 'تم تفعيل الوضع الصامت. سيبقى لومي هادئاً دون أي إزعاج حتى تنقر عليه.',
        discreet: 'تم تفعيل الوضع الهادئ. سأحدّث حالتي بصمت دون فتح الفقاعة تلقائياً.',
        balanced: 'تم تفعيل الوضع المتوازن. أتفاعل في اللحظات المهمة مع أزرار مفيدة.',
        chatty: 'تم تفعيل الوضع الثرثار! توقع الكثير من النصائح والتعليقات المباشرة.',
        clippy: '📎 يبدو أنك تريد تجربة المساعد الكلاسيكي! تم تفعيل وضع كليبي — وسأبقى مفيداً!',
      },
      formErrorSay:
        'عفواً! الحقل فارغ أو قصير جداً (3 أحرف على الأقل). هل أملأ عبارة جاهزة لك؟',
      formErrorClippySay:
        '📎 يبدو أنك تحاول جعل لومي يتحدث دون كتابة نص! انقر على «أصلح / املأ لي»!',
      formFilledSay:
        'تم الملء والإرسال! لومي جاهز للخطوة التالية — هل ننتقل إلى التحدي المصغّر؟',
      challengeErrorTargetedSay: (explanation) =>
        `تم رصد خطأ: ${explanation} انقر على «أصلح / املأ لي» لتطبيق الإجابة الصحيحة.`,
      challengeFixedSay: (explanation) =>
        `تم التصحيح! ${explanation} (+35 XP)`,
      positionResetSay: 'تمت إعادة ضبط الموقع إلى الزاوية الافتراضية.',
      positionLockedSay: 'تم تثبيت الموقع: لن يتحرك لومي تلقائياً بعد الآن.',
      positionUnlockedSay: 'تم إلغاء تثبيت الموقع: التجنّب التلقائي الذكي نشط من جديد.',
      proactiveCheckIn:
        'هل ما زلت هنا؟ هل تحتاج إلى مساعدة في تجربة النموذج أو استكشاف الموقع؟',
      proactiveYesButton: 'نعم، ساعدني',
      proactiveNoButton: 'لا شكراً',
      proactiveGuideReply:
        'رائع! لقد نقلتك مباشرةً إلى القسم التفاعلي. أخبرني إذا احتجت لأي مساعدة!',
      ecoFormErrorSay: (issues) =>
        `يمكنني مساعدتك في تصحيح الأرشيف. ${issues.join(' · ')}`,
      ecoFormErrorClippySay: (issues) =>
        `📎 يبدو أن هناك مشكلة في: ${issues.join(' · ')}! هل تريد أن أصلحها لك؟`,
      ecoFieldFixedSay: (fieldLabel) =>
        `تم تصحيح حقل «${fieldLabel}» بنجاح! لومي مبتهج!`,
      ecoFormFixedSay:
        'تم تصحيح جميع الحقول غير الصالحة! اضغط على تأكيد الآن للحصول على +50 XP.',
      ecoFormSuccessSay: (projectName) =>
        `أحسنت! تم تسجيل مشروع «${projectName}» في تشخيص الشيفرة الخضراء! فريقك يربح +50 XP!`,
    },
    intrusion: {
      muted: {
        label: 'صامت',
        shortLabel: 'صامت',
        description: 'هدوء تام دون نوافذ تلقائية أو أصوات.',
      },
      discreet: {
        label: 'هادئ',
        shortLabel: 'هادئ',
        description: 'شارة حالة صامتة دون فتح الفقاعة تلقائياً.',
      },
      balanced: {
        label: 'قياسي',
        shortLabel: 'متوازن',
        description: 'مساعدة في اللحظات المهمة دون إلحاح.',
      },
      chatty: {
        label: 'ثرثار',
        shortLabel: 'ثرثار',
        description: 'يتفاعل مع كل قسم ويشارك نصائح إضافية.',
      },
      clippy: {
        label: '📎 وضع كليبي (إضافي)',
        shortLabel: '📎 كليبي',
        description: 'ساخر ومُلحّ («يبدو أنك تحاول...»).',
      },
    },
    actionButtons: {
      goto_moods: 'استكشف القاعات الأربع',
      goto_challenge: 'أنقذ ذكريات المستقبل',
      goto_hero: 'العودة إلى البهو',
      goto_about: 'عرض حول المشروع',
      wake_up: 'أيقظ لومي',
      enable_discreet: 'تفعيل الوضع الهادئ',
      fix_challenge_error: 'أصلح / املأ لي',
      next_challenge_step: 'المرحلة التالية ←',
      view_challenge_recap: 'عرض الملخص ←',
      open_flash_quiz: 'ابدأ الاختبار السريع',
      fix_eco_field: 'أصلح هذا الحقل لي',
      fix_eco_form: 'التصحيح مع لومي',
      fill_archive_example: 'إعداد مثال للمساهمة',
      goto_eco_form: 'افتح كبسولة الزمن',
    },
    avatar: {
      ariaLabel: (moodLabel) => `التميمة لومي — المزاج: ${moodLabel}`,
    },
    moods: {
      idle: {
        label: 'سكون',
        badgeLabel: 'في الانتظار',
        avatarLabel: 'استعداد هادئ',
        description: 'تنفّس بطيء، رمش لطيف، وبؤبؤ يتتبع مؤشر الفأرة.',
        sampleMessage: 'كل شيء هادئ على الرادار. مستعد لتحليل خطوتك التالية!',
      },
      happy: {
        label: 'سعيد',
        badgeLabel: 'مبتهج',
        avatarLabel: 'متحمس',
        description: 'عيون هلالية، أجنحة خفيفة، وهالة زمردية مشرقة.',
        sampleMessage: 'روح فريق رائعة! الشيفرة تُبنى دون أي تحذير!',
      },
      thinking: {
        label: 'تفكير',
        badgeLabel: 'يفكّر',
        avatarLabel: 'تأمل',
        description: 'رأس مائل، نظرة جانبية، وشارة « ؟ ».',
        sampleMessage: 'همم... ماذا لو حسّنّا هذا المكوّن قبل التسليم النهائي؟',
      },
      alert: {
        label: 'تنبيه',
        badgeLabel: 'تنبيه',
        avatarLabel: 'انتباه',
        description: 'اهتزاز سريع، هوائي نشط، وشارة « ! ».',
        sampleMessage: 'انتبهوا! تحقّقوا من متغيرات .env قبل النشر النهائي!',
      },
      celebrating: {
        label: 'احتفال',
        badgeLabel: 'يحتفل',
        avatarLabel: 'احتفالي',
        description: 'قفزة مرحة، شرارات مضيئة، وهالة ذهبية حول الجسم.',
        sampleMessage: 'مرحى! تم اجتياز التحدي! لومي يحتفل بنجاحكم الليلي!',
      },
      sleeping: {
        label: 'نائم',
        badgeLabel: 'نائم',
        avatarLabel: 'في السكون',
        description: 'جفون مغلقة، تنفّس عميق، وعلامة « Zzz » هادئة.',
        sampleMessage: 'Zzz... لومي يشحن بطارياته للسباق البرمجي الأخير.',
      },
    },
    header: {
      brandTitlePrefix: 'ليلة المعلومات',
      brandTitleYear: '2026',
      brandSubtitle: 'لومي · تراث ومستقبل 2006–2046',
      navAriaLabel: 'التنقل الرئيسي',
      mobileNavAriaLabel: 'تنقل الهاتف',
      nav: {
        hero: 'البهو 2006–2046',
        timeline: 'الخط الزمني',
        moods: 'القاعات الأربع',
        challenge: 'أمين المستقبل',
        about: 'حول المشروع',
      },
      languageLabel: 'اختر اللغة',
      dbConnected: 'Supabase متصل',
      dbDemo: 'وضع تجريبي محلي',
      levelShort: (level) => `مستوى ${level}`,
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      readingProgressAria: 'تقدّم القراءة',
    },
    hero: {
      eyebrow: 'النسخة 20 · ليلة المعلومات 2026 · أرشيف التراث والمستقبل',
      titleBefore: 'متحف إنجازات البشرية، بإرشاد ',
      titleHighlight: 'لومي',
      titleAfter: ' (2006 – 2046).',
      subtitle:
        'عشرون عاماً من ليلة المعلومات (2006–2026): بعد كتابة أمر عشوائي في ذكاء اصطناعي غامض، قُذفنا عشرين عاماً نحو المستقبل في 2046. هناك، ورغم أزمات قاسية، ابتكرت البشرية سُبلاً ذكية للعيش والتعاون. وبعد عودتنا قبل دقائق من انطلاق النسخة العشرين، بدأت ذكريات 2046 تتلاشى: يوثّق هذا المتحف على عجل أرشيفات 2006–2046 قبل فوات الأوان.',
      wakeUpButton: 'أيقظ لومي',
      challengeButton: 'مسار أمين المستقبل',
      resetXpButton: 'تصفير الذاكرة',
      stats: {
        mood: 'المزاج',
        section: 'القاعة / القسم',
        totalXp: 'ذاكرة XP',
        interactions: 'الاستكشافات',
      },
      liveScenePill: 'أمينة المتحف · العيون تتبع الزائر',
      levelLabel: (level) => `المستوى ${level}`,
      sceneHint:
        'استكشف الخط الزمني والبطاقات الـ 16 والمسار وكبسولة الزمن مع لومي قبل أن تتلاشى ذكريات 2046.',
      temporalMemoryLabel: 'استقرار الذاكرة الزمنية',
      temporalMemoryHint: 'يرتفع باستكشاف العقود والبطاقات والتحديات مع لومي',
      temporalPromptStory:
        '20 عاماً من ليلة المعلومات ← حادث أمر ذكاء اصطناعي ← قفزة إلى 2046 ← إنقاذ الأرشيف قبل الفجر',
      narrativeQuote:
        '« ما تنقذه البشرية من النسيان اليوم يصبح صندوق أدوات أجيال 2046 غداً. »',
      keyFigures: [
        {
          value: '40 عاماً',
          label: 'من أرشيفات 2006–2046',
          detail: 'أربعة عقود من العبقرية الجماعية',
        },
        {
          value: '16 عملاً',
          label: 'واختراعاً موثقاً',
          detail: 'بطاقات دائمة ومؤقتة وغرائب',
        },
        {
          value: '4 قاعات',
          label: '+ كبسولة مفتوحة',
          detail: 'تراث حي ومساهمات تشاركية',
        },
      ],
    },
    timeline: {
      eyebrow: '01 · الخط الزمني التفاعلي (2006 ↔ 2046)',
      title: 'أربعون عاماً من التحولات الحاسمة، عقداً بعد عقد.',
      subtitle:
        'تنقّل من ولادة ليلة المعلومات عام 2006 حتى التكافل الذكي في 2046. انقر على أي حقبة لتثبيت سجلها التاريخي مع لومي (+5 XP).',
      stepNodes: ['2006', '2016', '2026', '2036', '2046'],
      eraPrefix: 'حقبة مؤرشفة',
      highlightsHeading: 'أبرز محطات العقد',
      listenButton: 'استمع لسرد لومي',
      savedBadge: 'حقبة مثبّتة',
      eras: [
        {
          id: '2006-2015',
          period: '2006–2015',
          milestoneYear: '2006',
          badge: 'التأسيس والمصدر المفتوح',
          title: 'يقظة المشاع المعرفي',
          summary:
            'ولادة ليلة المعلومات، صعود البرمجيات الحرة، انتشار اللوحات الإلكترونية الميسّرة (Arduino وRaspberry Pi) وديمقراطية المعرفة المفتوحة.',
          highlights: [
            'أولى دورات ليلة المعلومات: البرمجة التضامنية في ليلة واحدة.',
            'انتشار المختبرات التشاركية ولوحات Arduino ورخص المشاع الإبداعي.',
            'توسع ويكيبيديا المجتمعية والموسوعات التعاونية متعددة اللغات.',
          ],
          lumiNote:
            'حقبة 2006–2015: بدأ كل شيء مع مجتمعات رفضت احتكار المعرفة — وهذا هو أساس متحفنا كله!',
        },
        {
          id: '2016-2026',
          period: '2016–2026',
          milestoneYear: '2016 ← 2026',
          badge: 'التحول والترشيد',
          title: 'المنعطف المواطني',
          summary:
            'تعبئة الشباب من أجل المناخ، ازدهار التقنيات المنخفضة الذكية، تعميم معايير الإتاحة الرقمية الشاملة وظهور أولى نماذج الذكاء الاصطناعي المقتصدة.',
          highlights: [
            'نمو شبكات التقنية المستدامة القائمة على قابلية الإصلاح والترشيد.',
            'اعتماد معايير إتاحة الويب (WCAG والتنقل بلوحة المفاتيح ودعم RTL).',
            'النسخة 20 من ليلة المعلومات (2026): حادث الأمر الذي فتح نافذتنا على 2046.',
          ],
          lumiNote:
            'حقبة 2016–2026: انتقل المشاركون من نماذج سريعة إلى تصميم أخلاقي وشامل ومقتصد!',
        },
        {
          id: '2027-2036',
          period: '2027–2036',
          milestoneYear: '2036',
          badge: 'الهندسة الحية',
          title: 'عصر المحاكاة الحيوية ومسابقة ليبين',
          summary:
            'مواد حية ذاتية الالتئام، ومدن إسفنجية تحتفظ بمياه الأمطار، وشبكات شمسية دقيقة مشتركة على مستوى الأحياء.',
          highlights: [
            'مدن إسفنجية خضراء تخفض جزر الحرارة بمقدار 4 درجات دون مكيفات.',
            'موجة جديدة من مخترعي مسابقة ليبين لحلول الماء والطاقة الجيبية.',
            'شبكات طاقة شمسية محلية صامدة أمام موجات الحر والانقطاعات.',
          ],
          lumiNote:
            'حقبة 2027–2036: بدلاً من مصارعة الطبيعة، استلهم المهندسون الأنظمة البيئية وكافأوا البساطة العبقرية.',
        },
        {
          id: '2037-2046',
          period: '2037–2046',
          milestoneYear: '2046',
          badge: 'أفق 2046',
          title: 'التكافل الذكي',
          summary:
            'رعاية صحية وقائية مفتوحة المصدر، وترجمة فورية محلية على الأجهزة، وإحياء علمي للمعارف المعمارية والزراعية المتوارثة.',
          highlights: [
            'تشخيصات طبية مفتوحة وأطراف صناعية مطبوعة محلياً وقابلة للتعديل.',
            'ترجمة فورية دون إنترنت تجمع المنطوق والمكتوب ولغة الإشارة.',
            'الجمع بين حكمة الأجداد (الطين والقنوات والزراعة الحراجية) والمستشعرات الخفيفة.',
          ],
          lumiNote:
            'أفق 2037–2046: في 2046 لا يلغي المستقبل الماضي — بل يزاوج بين الحكمة المتوارثة والتقنية المقتصدة!',
        },
      ],
    },
    moodLab: {
      eyebrow: '02 · القاعات الموضوعاتية والبطاقات المتحفية',
      title: 'أربع قاعات وست عشرة قطعة بارزة من 2006 إلى 2046.',
      subtitle:
        'تصفّح البطاقات المتحفية الكاملة عبر المعارض الدائمة والمؤقتة (ذكريات 2046 الهشة) والمجموعات الغريبة. كل قطعة تمنحك تعليقاً حصرياً من لومي.',
      easterEggButton: 'القطعة السرية لعام 2046',
      activeBadge: 'نشط',
      xpBadge: '+5 XP',
      quote: (text) => `« ${text} »`,






      filterLabel: 'تصفية حسب نوع المعرض',
      filters: {
        all: 'الكل',
        permanent: 'معرض دائم',
        ephemeral: 'معرض مؤقت (ذكرى هشة 2046)',
        curiosity: 'مجموعة غريبة',
      },
      filterReplies: {
        all: 'إليكم جميع القطع الـ 16 المحفوظة بين 2006 و2046 في قاعاتنا الأربع!',
        permanent: 'المعارض الدائمة: الإنجازات الراسخة والمستدامة بين 2006 و2046.',
        ephemeral: 'المعارض المؤقتة: انتبهوا، هذه ذكريات هشة من 2046 توشك أن تتلاشى! انقروا لتثبيتها.',
        curiosity: 'المجموعات الغريبة: المصادفات المختبرية العبقرية والاكتشافات غير المتوقعة من 2046!',
      },
      roomAllLabel: 'جميع القاعات',
      exhibitCount: (count) => `${count.toLocaleString('ar')} ${count >= 3 && count <= 10 ? 'قطع' : 'قطعة'}`,
      roomReplies: {
        all: 'نظرة شاملة على القاعات الأربع والبطاقات الـ 16 في المتحف (2006–2046).',
        'salle-1': 'القاعة الأولى: أهلاً بكم عند المخترعين الغريبين وفائزي مسابقة ليبين (2006–2046)!',
        'salle-2': 'القاعة الثانية: هنا ينبض المشاع المفتوح وويكيبيديا المجتمعية و20 دورة من ليلة المعلومات!',
        'salle-3': 'القاعة الثالثة: شبكات الطاقة المحلية والأطراف القابلة للطباعة والمدن الإسفنجية والشمولية!',
        'salle-4': 'القاعة الرابعة: الصدف السعيدة وأخطاء المختبرات المثمرة والمجموعات الغريبة لعام 2046!',
      },
      exhibitionBadges: {
        permanent: 'معرض دائم',
        ephemeral: 'مؤقت · ذكرى هشة 2046',
        curiosity: 'مجموعة غريبة',
      },
      cartelLabels: {
        inventory: 'رقم الأرشيف',
        year: 'السنة',
        origin: 'المخترع / الجماعة',
        status: 'الحالة',
        impact: 'الأثر الإنساني',
      },
      listenLumiButton: 'استمع لتعليق لومي',
      rooms: [
        {
          id: 'salle-1',
          code: 'الجناح 01',
          title: 'مخترعون غريبو الأطوار وابتكارات مسابقة ليبين (2006–2046)',
          origin: 'ابتكارات يومية ذكية وبسيطة',
        },
        {
          id: 'salle-2',
          code: 'الجناح 02',
          title: 'مجموعات شغوفة والمشاع المفتوح',
          origin: '20 عاماً من الإبداع الرقمي والبرمجيات الحرة والتضامن',
        },
        {
          id: 'salle-3',
          code: 'الجناح 03',
          title: 'فرق ملتزمة: المناخ والتضامن وإمكانية الوصول',
          origin: 'حلول عملية للشمولية والترشيد الرقمي',
        },
        {
          id: 'salle-4',
          code: 'الجناح 04',
          title: 'صدف سعيدة ومجموعات غريبة',
          origin: 'اكتشافات وُلدت من خطأ عبقري في المختبر',
        },
      ],
      exhibits: [
        {
          id: 'ex-condenseur',
          inventoryCode: 'INV-2034-LP01',
          roomId: 'salle-1',
          exhibitionType: 'permanent',
          year: '2034',
          origin: 'ورشة ليبين المتوسطية ومختبرات المواطنين',
          title: 'مكثّف الندى الشمسي الجيبي',
          summary:
            'جهاز قابل للطي مستوحى من مسابقة ليبين ومبطن بغشاء يحاكي خنافس الصحراء. يلتقط رطوبة الصباح لإنتاج ماء شروب دون كهرباء أو مرشحات مستهلكة، ويتسع داخل حقيبة مدرسية.',
          impact: 'حتى لترين من الماء النقي كل صباح في المناطق الريفية المعزولة.',
          lumiStory: 'القاعة I (2034): وُلد في مسابقة ليبين، وينتج لترين من الماء العذب كل صباح دون واط كهربائي واحد!',
          mood: 'happy',
        },
        {
          id: 'ex-tuile',
          inventoryCode: 'INV-2039-LP04',
          roomId: 'salle-1',
          exhibitionType: 'ephemeral',
          year: '2039',
          origin: 'خزافون وصنّاع طوب مستقلون في الشمال',
          title: 'بلاط نباتي منقٍّ للهواء',
          summary:
            'خزف مسامي مطبوخ بحرارة منخفضة ومزروع بطحالب محلية تقاوم الصقيع والحر. يوضع فوق الأسقف القائمة دون هياكل ثقيلة لالتقاط الجسيمات الدقيقة وامتصاص أمطار العواصف.',
          impact: 'خفض مُقاس بمقدار 4 درجات مئوية تحت الأسقف دون تكييف ميكانيكي.',
          lumiStory: 'ذكرى هشة 2039: مزج مخترع شغوف الطين المحلي بالطحالب لتبريد المدن 4 درجات طبيعياً!',
          mood: 'thinking',
        },
        {
          id: 'ex-clavier',
          inventoryCode: 'INV-2029-LP07',
          roomId: 'salle-1',
          exhibitionType: 'curiosity',
          year: '2029',
          origin: 'مجموعة مبرمجي الليل وصنّاع الساعات',
          title: 'لوحة مفاتيح ميكانيكية ذاتية التغذية',
          summary:
            'كل ضغطة مفتاح تشغّل مولداً دقيقاً مستلهماً من الساعات الميكانيكية الأوتوماتيكية. يخزّن مكثف فائق المتانة طاقة النقر للإرسال اللاسلكي المنخفض الطاقة دون أي بطارية ليثيوم.',
          impact: 'صفر بطاريات كيميائية واستقلالية دائمة للمطورين والصحفيين.',
          lumiStory: 'مجموعة غريبة (2029): صُمّمت للبرمجة طوال الليل دون شاحن! كلما كتبت أسرع زادت طاقتها.',
          mood: 'celebrating',
        },
        {
          id: 'ex-frigo-argile',
          inventoryCode: 'INV-2032-LP11',
          roomId: 'salle-1',
          exhibitionType: 'permanent',
          year: '2032',
          origin: 'مهندسو الترشيد وخزافو الساحل وأراس',
          title: 'حافظة تبريد تبخيرية معيارية من الطين النيء',
          summary:
            'إعادة تصميم حديثة لمبدأ الجرة داخل الجرة المتوارث مع مؤشر رطوبة نحاسي بسيط. تُصنع محلياً من الطين المسامي والرمل الرطب لحفظ اللقاحات والمحاصيل دون ضاغط كهربائي.',
          impact: 'خفض هدر الغذاء واللقاحات بنسبة 65% في العيادات غير الموصولة بالشبكة.',
          lumiStory: 'القاعة I (2032): التقاء حكمة الفخار العريقة بمقياس نحاسي منخفض التقنية نال جائزة ليبين!',
          mood: 'happy',
        },
        {
          id: 'ex-wikipedia',
          inventoryCode: 'INV-2006-CM01',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2006–2046',
          origin: 'مجتمعات المتطوعين ومشروع Kiwix دون إنترنت',
          title: 'ويكيبيديا المجتمعية ومشاع المعرفة',
          summary:
            'أربعون عاماً من المعرفة الموثقة والمترجمة تطوعياً بأكثر من 300 لغة حية وإقليمية. بحلول 2046 تتسع الموسوعة كاملة داخل مكتبات شمسية صغيرة في المدارس القروية وسفن الإغاثة.',
          impact: 'وصول حر ومجاني خالٍ من الإعلانات إلى التراث العلمي والثقافي العالمي.',
          lumiStory: 'القاعة II (2006–2046): دليل حي على أن ملايين المتطوعين يبنون أعظم مشاع معرفي في التاريخ!',
          mood: 'happy',
        },
        {
          id: 'ex-ndi',
          inventoryCode: 'INV-2026-CM02',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2006–2026',
          origin: '20 جيلاً من طلبة ليلة المعلومات والموجّهين',
          title: '20 دورة من ليلة المعلومات والبرمجيات الحرة',
          summary:
            'عشرون عاماً من الطلبة والمصممين والجمعيات يبتكرون معاً أدوات مدنية مفتوحة في ليلة بيضاء واحدة. من تجارب Arduino الأولى إلى البرمجيات الحرة الحديثة، غذّت نماذجهم منظومة تضامن تقني متكاملة.',
          impact: 'أكثر من 10,000 مشروع مفتوح ومئات الأدوات التضامنية المنجزة حتى الفجر.',
          lumiStory: 'القاعة II (النسخة 20): في ليلة 2026 هذه فتح أمرنا العشوائي نافذة 2046 — والآن دوركم لكتابة المستقبل!',
          mood: 'celebrating',
        },
        {
          id: 'ex-mesh',
          inventoryCode: 'INV-2041-CM06',
          roomId: 'salle-2',
          exhibitionType: 'ephemeral',
          year: '2041',
          origin: 'هواة الراديو وشبكات LoRa المجتمعية',
          title: 'شبكات تضامن متشابكة دون إنترنت',
          summary:
            'عُقد إرسال منخفضة الاستهلاك مثبّتة على الأسطح والمدارس لنقل إنذارات الطقس ورسائل الإغاثة. حتى عند انقطاع الكابلات البحرية أو مراكز البيانات، يبقى التنسيق المحلي متصلاً.',
          impact: 'استمرار الإغاثة والتنسيق المدني خلال العواصف والانقطاعات الكبرى.',
          lumiStory: 'ذكرى هشة 2041: عقدة شمسية صغيرة على شرفة تكفي لإبقاء حي كامل متصلاً دون أي سحابة!',
          mood: 'alert',
        },
        {
          id: 'ex-repair-cafe',
          inventoryCode: 'INV-2028-CM09',
          roomId: 'salle-2',
          exhibitionType: 'permanent',
          year: '2028',
          origin: 'الشبكة الدولية لمقاهي الإصلاح والمختبرات',
          title: 'جواز السفر العالمي لقابلية الإصلاح المفتوحة',
          summary:
            'سجل عام يضم المخططات الإلكترونية وقطع الغيار القابلة للطباعة ثلاثية الأبعاد وأدلة التشخيص للأجهزة اليومية. يحمل كل جهاز رمز QR محفوراً يقود مباشرة إلى دليل تفكيكه وإصلاحه الدائم.',
          impact: 'مضاعفة العمر الافتراضي للأجهزة 3.5 مرة بين 2026 و2046.',
          lumiStory: 'القاعة II (2028): انتهى التقادم المبرمج يوم أصبحت مخططات الإصلاح مشاعاً عاماً متاحاً للجميع!',
          mood: 'thinking',
        },
        {
          id: 'ex-microgrid',
          inventoryCode: 'INV-2036-EQ01',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2036',
          origin: 'تعاونيات الطاقة المحلية في الأحياء',
          title: 'شبكات طاقة محلية وتضامنية ذكية',
          summary:
            'حلقات كهربائية ذكية قريبة تدار بخوارزميات خفيفة، وتربط أسطح المدارس الشمسية والمستشفيات. يغذّي الفائض النهاري الأسر الهشة تلقائياً دون خسائر النقل الطويل.',
          impact: 'استقلالية طاقوية محلية بنسبة 78% وتقليص فاقد الشبكة أربع مرات.',
          lumiStory: 'القاعة III (2036): انتهى هدر الكهرباء عبر آلاف الكيلومترات — كل حي يتشارك طاقته النظيفة محلياً!',
          mood: 'happy',
        },
        {
          id: 'ex-prothese',
          inventoryCode: 'INV-2031-EQ04',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2031',
          origin: 'الفرق الطبية الحيوية المفتوحة e-Nable 2030',
          title: 'أطراف صناعية مفتوحة وقابلة للطباعة والتمدد',
          summary:
            'تصاميم بارامترية مجانية تتيح لأي ورشة حيّ طباعة يد أو ساعد خفيف من بوليمرات حيوية معاد تدويرها. تتمدد المفاصل القابلة للضبط مع نمو الطفل دون استبدال كامل مكلف.',
          impact: 'خفض التكلفة 40 مرة وتسليم محلي في أقل من 3 ساعات.',
          lumiStory: 'القاعة III (2031): تنشر الفرق الملتزمة تصاميم حرة تعيد الاستقلالية والابتسامة للأطفال حول العالم.',
          mood: 'celebrating',
        },
        {
          id: 'ex-traduction',
          inventoryCode: 'INV-2044-EQ08',
          roomId: 'salle-3',
          exhibitionType: 'ephemeral',
          year: '2044',
          origin: 'تحالف الإتاحة الشاملة واللغويون الأحرار',
          title: 'ترجمة فورية شاملة ومتاحة للجميع',
          summary:
            'محرك مدمج يعمل محلياً على معالجات منخفضة الطاقة ليترجم آنياً الكلام والنص RTL/LTR ولغة الإشارة دون أن تغادر أي محادثة طبية أو إدارية جهاز المستخدم.',
          impact: 'إزالة الحواجز اللغوية والحسية في المدارس والمستشفيات والبلديات.',
          lumiStory: 'ذكرى هشة 2044: في 2046 يتواصل الجميع بلغتهم الأم — العربية أو الفرنسية أو الإنجليزية أو الإشارة — محلياً وبخصوصية تامة!',
          mood: 'thinking',
        },
        {
          id: 'ex-ville-eponge',
          inventoryCode: 'INV-2037-EQ12',
          roomId: 'salle-3',
          exhibitionType: 'permanent',
          year: '2037',
          origin: 'مخططو المدن المائيون وتجمعات السكان',
          title: 'المدن الإسفنجية وإحياء القنوات المائية القديمة',
          summary:
            'تحويل الشوارع الكتيمة إلى مسارات نفاذة مستلهمة من القنوات الفارسية والواحات التقليدية. تتسلل مياه الأمطار عبر الجذور إلى صهاريج جوفية باردة لري الحدائق صيفاً.',
          impact: 'تراجع الفيضانات المفاجئة بنسبة 70% واكتفاء ذاتي لري حدائق الأحياء.',
          lumiStory: 'القاعة III (2037): مدن 2046 تشرب المطر بدلاً من تصريفه — توحيد بين الهندسة التراثية والبيئة الحديثة!',
          mood: 'happy',
        },
        {
          id: 'ex-cicatrisant',
          inventoryCode: 'INV-2038-HZ02',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2038',
          origin: 'مختبر المواد اللينة (خطأ سعيد)',
          title: 'مواد بوليمرية حيوية ذاتية الالتئام',
          summary:
            'اكتُشفت حين نسي باحث عينة طحالب طوال عطلة نهاية الأسبوع قرب مستشعر رطوبة غير معاير. عند ملامسة الهواء والضوء اللطيف تلتحم روابطها الهيدروجينية تلقائياً دون حرارة أو غراء.',
          impact: 'التئام أغلفة الأجهزة والوصلات والأنابيب تلقائياً خلال ساعات دون نفايات.',
          lumiStory: 'القاعة IV (2038): نسيان بسيط مساء الجمعة أهدى البشرية مواد تداوي نفسها مثل لحاء الأشجار!',
          mood: 'thinking',
        },
        {
          id: 'ex-biolum',
          inventoryCode: 'INV-2045-HZ05',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2045',
          origin: 'علماء الأحياء البحرية ومخططو السماء الليلية',
          title: 'إضاءة حيوية حضرية دون كهرباء',
          summary:
            'وُلدت من مزرعة بحرية نُسيت في خزانة مظلمة وتفاعلت مع نسيم الليل. تغلّف طحالب دقيقة آمنة داخل أعمدة زجاجية معاد تدويرها تتغذى بماء المطر لتنير الممرات بوهج فيروزي هادئ.',
          impact: 'إنارة ليلية بصفر واط تحترم الملقّحات وسماء النجوم.',
          lumiStory: 'مجموعة غريبة (2045): في 2046 تتلألأ ممرات الدراجات بهدوء بفضل طحالب مسالمة ودون أي هدر كهربائي!',
          mood: 'celebrating',
        },
        {
          id: 'ex-calculette',
          inventoryCode: 'INV-2042-HZ07',
          roomId: 'salle-4',
          exhibitionType: 'ephemeral',
          year: '2042',
          origin: 'أمين البرمجيات في متحف 2006–2046',
          title: 'ضغط بيانات فائق من خطأ برمجي قديم',
          summary:
            'أثناء ترميم محاكي آلة حاسبة من عام 2006، لاحظ مطور أن تجاوزاً عددياً غير متوقع أنشأ نمطاً رياضياً بالغ الكثافة. تحول تلك الصدفة إلى ترميز حر يضغط خرائط المتحف وسجلاته بنسبة 92%.',
          impact: 'خفض هائل لبصمة الخوادم وتصفح سلس حتى مع الإنترنت البطيء جداً.',
          lumiStory: 'ذكرى هشة 2042: من كان يظن أن خطأً حسابياً من 2006 سيخفف أرشيفات الثقافة في 2046؟',
          mood: 'alert',
        },
        {
          id: 'ex-sourdine',
          inventoryCode: 'INV-2040-HZ10',
          roomId: 'salle-4',
          exhibitionType: 'curiosity',
          year: '2040',
          origin: 'صانعو الآلات الصوتية ومهندسو الصوت',
          title: 'نافذة صوتية صامتة بهندسة الأرغن',
          summary:
            'من طباعة ثلاثية الأبعاد مقلوبة بالخطأ لمكبر صوت، نتجت شبكة خلوية تلغي ضجيج المرور وتسمح بمرور تغريد الطيور وأصوات البشر بوضوح. تُجهز بها اليوم المدارس والمستشفيات.',
          impact: 'استعادة هدوء المدن دون إغلاق محكم أو عزل كهربائي.',
          lumiStory: 'القاعة IV (2040): حتى أخطاء الطباعة الثلاثية تتحول إلى روائع حين يحتفظ الفريق بفضوله العلمي!',
          mood: 'happy',
        },
      ],
      savedExhibitBadge: 'تم سماع التعليق',
      exploreExhibitBadge: 'الأرشيف جاهز',
      expressionsTitle: 'تعابير لومي (أمينة المتحف)',
      expressionsSubtitle: 'جرّب تعابير SVG الستة للومي مباشرة أو اجعلها تتحدث.',
    },
    challenge: {
      eyebrow: '03 · مسار «أمين متحف المستقبل (2006–2046)»',
      title: 'خمس محطات تحكيمية لتثبيتها قبل الفجر.',
      subtitle:
        'اختبر معرفتك بالقاعات الأربع، والمحاكاة الحيوية لعام 2036، والحكمة المتوارثة المجددة، والإتاحة الشاملة. تشرح لومي وتصحّح مباشرة.',
      progressAria: 'تقدّم مسار أمين المستقبل',
      scoreStatus: (count) =>
        `الذاكرة المثبّتة · ${count} ${count === 1 ? 'ذكرى محفوظة' : 'ذكريات محفوظة'}`,
      questionHeader: (index, category) => `ذكرى ${index} · ${category}`,
      answersAria: 'الإجابات',
      seeRecap: 'عرض الملخص',
      nextQuestion: 'الذكرى التالية',
      recapItemPrefix: (index) => `ذ${index}`,
      bonusClaimed: 'تم استلام مكافأة الذاكرة',
      claimBonus: 'ختم الملخص (+50 XP)',
      replay: 'إعادة المسار',
      correctFeedbackSay: (explanation) => `${explanation} (+35 XP)`,
      recapSay: (correct, total, rankTitle) =>
        `اكتمل المسار: تم إنقاذ ${correct}/${total} ذكريات. اللقب: ${rankTitle}.`,
      bonusSay: (correct, total, rankTitle) =>
        `تم تثبيت الأرشيف: ${correct}/${total}، بلقب ${rankTitle}. مكافأة +50 XP.`,
      resetSay: (total) =>
        `تمت إعادة ضبط المسار. البداية من الذكرى 1/${total}.`,
      ranks: {
        perfect: {
          title: 'كبير أمناء عام 2046',
          detail: 'جميع ذكريات 2006–2046 سليمة تماماً. أجيال المستقبل تشكركم!',
        },
        high: {
          title: 'حارس المشاع المفتوح',
          detail: 'ذاكرة زمنية ممتازة. تفصيل واحد فقط وتكتمل المجموعة.',
        },
        mid: {
          title: 'مستكشف الزمن',
          detail: 'المعالم الأساسية ثابتة. راجع بطاقات القاعات الأربع مع لومي.',
        },
        starter: {
          title: 'متدرّب ليلة المعلومات',
          detail: 'ذكريات 2046 ما زالت هشة. أعد المسار لتثبيتها!',
        },
      },
      questions: [
        {
          orderIndex: 1,
          category: 'مسابقة ليبين المستقبلية',
          question:
            'في القاعة الأولى (2006–2046)، ما الأداة الذكية التي تجمع الماء دون شبكة كهرباء؟',
          options: [
            'خادم فيديو 8K مبرد بالديزل',
            'مكثّف الندى الشمسي الجيبي',
            'لوحة إعلانات مضاءة دائماً',
          ],
          correctIndex: 1,
          explanation:
            'صحيح! يجسّد مكثّف الندى الشمسي الجيبي (2034) عبقرية الترشيد في مسابقة ليبين المستقبلية.',
          xpReward: 35,
        },
        {
          orderIndex: 2,
          category: 'المجموعات الشغوفة',
          question:
            'كيف شكّلت المجموعات الشغوفة في القاعة الثانية العالم الرقمي بين 2006 و2046؟',
          options: [
            'عبر البرمجيات الحرة وويكيبيديا المجتمعية و20 دورة من التضامن في ليلة المعلومات',
            'بإغلاق الوصول إلى جميع المعارف العامة',
            'بحذف جميع الوثائق التقنية',
          ],
          correctIndex: 0,
          explanation:
            'أحسنت! بنى المشاع المفتوح وتضامن الطلبة أدوات مستدامة ومشتركة للجميع.',
          xpReward: 35,
        },
        {
          orderIndex: 3,
          category: 'الصدف السعيدة والغرائب',
          question:
            'ما الاكتشاف في القاعة الرابعة الذي وُلد من «خطأ مختبري سعيد» نحو عام 2045؟',
          options: [
            'الإضاءة الحيوية الحضرية دون كهرباء والمواد ذاتية الالتئام',
            'ملف فيديو بحجم 4 غيغابايت لزر واحد',
            'كتابة المفاتيح السرية داخل المتصفح',
          ],
          correctIndex: 0,
          explanation:
            'ممتاز! قدّمت الصدف المختبرية السعيدة إضاءة حيوية دون أي هدر للطاقة.',
          xpReward: 35,
        },
        {
          orderIndex: 4,
          category: 'المحاكاة الحيوية وحكمة 2046',
          question:
            'بين 2027 و2046، كيف جمعت المدن بين العلم الحديث والمعارف التراثية المجددة؟',
          options: [
            'بتعبيد كل الشوارع بإسمنت كتيم للماء',
            'عبر المدن الإسفنجية والتبريد السلبي بالطين النيء والمواد ذاتية الالتئام',
            'بإزالة جميع الأشجار من الأحياء',
          ],
          correctIndex: 1,
          explanation:
            'صحيح! يزاوج تكافل 2037–2046 بين التقنيات التراثية المقتصدة والمحاكاة الحيوية المفتوحة.',
          xpReward: 35,
        },
        {
          orderIndex: 5,
          category: 'إمكانية الوصول والفرق الملتزمة',
          question:
            'في القاعة الثالثة وفي هذا المتحف، ما الذي يضمن وصول كل زائر لإنجازات 2006–2046؟',
          options: [
            'تعطيل لوحة المفاتيح وتشغيل صوت مرتفع باستمرار',
            'الجمع بين SVG الخفيف والترجمة FR/EN/AR والتنقل بلوحة المفاتيح والتحكم في التميمة',
            'إزالة التباين وإخفاء تسميات الحقول',
          ],
          correctIndex: 1,
          explanation:
            'بالضبط! الشمولية وأزرار الهدوء ورسوم SVG المقتصدة تجعل المتحف مستداماً للجميع.',
          xpReward: 35,
        },
      ],
    },
    ecoForm: {
      eyebrow: '04 · كبسولة الزمن «إضافة إنجاز إلى المتحف (2006–2046)»',
      title: 'سجّل إنجازاً قبل أن تتلاشى ذكراه.',
      subtitle:
        'أودع اختراعاً أو اكتشافاً أو مغامرة إنسانية في كبسولة الزمن وشاهد إضافتك في المعرض المباشر. تتجنب لومي الحقول النشطة وتصحّح الأخطاء عند الطلب (+50 XP).',
      projectLabel: 'اسم الاختراع / الاكتشاف / المغامرة الإنسانية',
      projectPlaceholder: 'مثال: مكثّف الندى الشمسي 2046',
      projectErrorEmpty: 'اسم الاختراع أو الاكتشاف مطلوب.',
      projectErrorShort: 'يجب إدخال 3 أحرف على الأقل لتسجيل هذا الإنجاز.',
      projectIssueName: 'اسم الاختراع (3 أحرف على الأقل)',
      projectSample: 'بلاط نباتي منقٍّ للهواء 2046',
      emailLabel: 'البريد الإلكتروني للأمين / الزائر',
      emailPlaceholder: 'curator@museum-2046.org',
      emailErrorEmpty: 'البريد الإلكتروني للأمين / الزائر مطلوب.',
      emailErrorInvalid: 'صيغة البريد الإلكتروني غير صالحة (مثال: curator@museum-2046.org).',
      emailIssueName: 'بريد إلكتروني صالح',
      emailSample: 'lumi-curator@cesi-arras.fr',
      goalLabel: 'فئة المتحف',
      goalPlaceholder: 'اختر قاعة / فئة في المتحف...',
      goalErrorEmpty: 'يرجى اختيار فئة في المتحف.',
      goalIssueName: 'فئة المتحف',
      goals: [
        { value: 'savants-lepine', label: 'مخترعون غريبو الأطوار ومسابقة ليبين' },
        { value: 'collectifs-passionnes', label: 'مجموعات شغوفة' },
        { value: 'equipes-engagees', label: 'فرق ملتزمة' },
        { value: 'hasard-insolite', label: 'صدفة سعيدة وغرائب' },
      ],
      submitButton: 'ختم في كبسولة الزمن (+50 XP)',
      submittedTitle: 'تم ختم الإنجاز في متحف 2006–2046!',
      submittedSubtitle: 'تم حفظ ذكراكم في كبسولة الزمن وإضافتها إلى المعرض (+50 XP).',
      savedCloudLabel: 'محفوظ في Supabase',
      resetForm: 'تسجيل إنجاز آخر',
      galleryTitle: 'معرض المساهمات الحديثة',
      gallerySubtitle: 'إبداعات الزوار وأمثلة ملهمة من أرشيف 2006–2046.',
      galleryVisitorBadge: 'مساهمة زائر',
      galleryCuratorBadge: 'أرشيف المتحف',
      sampleGallery: [
        {
          projectName: 'آبار تبريد من الطين النيء المتصلة',
          goal: 'savants-lepine',
          note: 'تبريد سلبي لقاعات الدراسة صيفاً يستلهم العمارة الصحراوية ومستشعرات الرطوبة الخفيفة.',
          contributor: 'فريق بناة البيئة · أراس',
          year: '2035',
        },
        {
          projectName: 'موسوعة البذور الحرة والزراعات المتنوعة',
          goal: 'collectifs-passionnes',
          note: 'قاعدة بيانات مفتوحة لـ 4,200 صنف مقاوم للجفاف مترجمة إلى 38 لغة محلية.',
          contributor: 'تجمع البذور المفتوحة',
          year: '2031',
        },
        {
          projectName: 'حبر طحلبي موصل قابل للغسل',
          goal: 'hasard-insolite',
          note: 'اكتُشف مصادفة في مختبر طلابي لطباعة دوائر قابلة للتحلل الحيوي على ورق معاد تدويره.',
          contributor: 'مختبر الطباعة الحيوية',
          year: '2043',
        },
      ],
    },
    footer: {
      brandTitle: 'لومي — متحف الإنجازات (2006–2046)',
      description:
        'النسخة 20 من ليلة المعلومات 2026: متحف تراث ومستقبل حيّ وخفيف وشامل لحفظ الإنجازات البشرية بين 2006 و2046.',
      quickNavHeading: 'خريطة المتحف',
      quickLinks: {
        hero: 'البهو 2006–2046',
        timeline: 'الخط الزمني',
        moods: 'القاعات الأربع',
        challenge: 'أمين المستقبل',
      },
      wakeTalkButton: 'اسأل لومي (أمينة المتحف)',
      teamHeading: 'ليلة المعلومات والفريق',
      teamNote: 'طُوّر خلال النسخة العشرين من ليلة المعلومات 2026.',
      teamCredits:
        'فريق ليلة المعلومات 2026 · القائد: بو عبيد زين العابدين · تحدي « Compagnons d’interface d’antan » — CESI Arras',
      ecoBadge: '100% SVG • ترشيد وإمكانية وصول 2006–2046',
      backToTop: 'العودة إلى البهو',
      copyright: '© 2026 فريق NDI • متحف 2006–2046 ولومي',
      tagline: 'ذكريات محفوظة حتى الفجر ✨',
    },
    widget: {
      asideAria: 'المساعد التفاعلي لومي',
      levelUnlocked: (level) => `تم فتح المستوى ${level}`,
      muteTitle: 'تفعيل الأصوات',
      unmuteTitle: 'كتم الأصوات',
      muteAria: 'تفعيل الأصوات والتفاعلات التلقائية',
      unmuteAria: 'تفعيل الوضع الصامت',
      collapseTitle: 'تصغير (Esc)',
      collapseAria: 'تصغير لوحة حوار لومي',
      collapseLabel: 'تصغير',
      completeTypingAria: 'إظهار رسالة لومي كاملة فوراً',
      messageAria: 'رسالة لومي',
      flashQuizTitle: 'اختبار سريع',
      closeQuiz: 'إغلاق',
      quizProgressAria: 'تقدّم الاختبار السريع',
      quizPerfect: 'أداء مثالي! يمنحك لومي وسام البرق.',
      quizGoodTry: 'محاولة جميلة! تبقى الشروحات أفضل وسيلة للمراجعة.',
      replayQuiz: 'إعادة اللعب',
      seeScore: 'عرض النتيجة',
      nextQuestion: 'السؤال التالي',
      actions: {
        help: 'مساعدة',
        challenge: 'التحدي',
        tip: 'نصيحة',
        quiz: 'اختبار',
      },
      ai: {
        questionPlaceholder: 'اسأل لومي عن متحف 2006–2046...',
        sendAria: 'إرسال السؤال إلى لومي',
        inventionButton: '✨ فكرة اختراع 2046',
        thinkingLabel: 'لومي يفكّر...',
        modeConnected: 'ذكاء اصطناعي متصل',
        modeLocal: 'الوضع المحلي',
        localChatReplies: [
          'بين 2006 و2046، تُظهر قاعاتنا الأربع كيف بنى المخترعون المبدعون والمجموعات المفتوحة والفرق الملتزمة والصدف السعيدة عالماً أكثر ذكاءً وترشيداً.',
          'ذكرى 2046: في القاعة الرابعة، تضيء الإضاءة الحيوية الحضرية الشوارع دون كهرباء — وقد وُلدت من خطأ مختبري سعيد!',
          'نصيحة أمينة المتحف: استكشفوا المعارض المؤقتة قبل أن تتلاشى وسجّلوا إنجازكم في كبسولة الزمن (#eco-form)!',
        ],
        localInventions: [
          {
            projectName: 'مكثّف الندى الشمسي 2046',
            goal: 'savants-lepine',
            reply:
              'فكرة 2046 (القاعة I — مسابقة ليبين): «مكثّف الندى الشمسي 2046» — تم ملؤها في كبسولة الزمن!',
          },
          {
            projectName: 'شبكة التضامن المتشابكة 2046',
            goal: 'collectifs-passionnes',
            reply:
              'فكرة 2046 (القاعة II — المجموعات الشغوفة): «شبكة التضامن المتشابكة 2046» — تم ملؤها في كبسولة الزمن!',
          },
          {
            projectName: 'إضاءة حيوية دون كهرباء 2046',
            goal: 'hasard-insolite',
            reply:
              'فكرة 2046 (القاعة IV — الصدف السعيدة): «إضاءة حيوية دون كهرباء 2046» — تم ملؤها في كبسولة الزمن!',
          },
        ],
      },
      quizStartSay: 'هل أنت مستعد لاختبار سريع؟ سؤال واحد في كل مرة.',
      quizCorrectSay: (explanation) => `عمل رائع! +25 XP — ${explanation}`,
      quizWrongSay: (explanation) => `عفواً! ${explanation}`,
      quizFinishedSay: (score, total) =>
        `انتهى الاختبار السريع: ${score}/${total}. أعده متى شئت!`,
      quizReplaySay: 'نعيد الاختبار السريع. السؤال الأول!',
      xpProgressAria: 'تقدّم الخبرة',
      dockCollapseAria: 'تصغير لومي',
      dockOpenAria: (level, unread) =>
        `فتح لومي، المستوى ${level}${unread ? '، رسالة جديدة' : ''}`,
      settingsTitle: 'إعدادات لومي',
      settingsAria: 'فتح أو إغلاق إعدادات لومي',
      backToChat: 'رجوع',
      silenceOneClick: 'إسكات',
      silenceOneClickAria: 'إسكات وتصغير لومي بنقرة واحدة',
      intrusionLabel: 'مستوى التطفل',
      reducedMotionLabel: 'تقليل الحركة',
      reducedMotionHint: 'يعطّل الحركات المستمرة',
      lockPositionLabel: 'تثبيت الموقع',
      lockPositionHint: 'يعطّل التجنّب التلقائي',
      resetPositionButton: 'إعادة ضبط الموقع',
      dragHandleAria: 'تحريك لومي (اسحب أو استخدم مفاتيح الأسهم)',
      keyboardShortcut: 'Alt + L: فتح المحادثة أو تصغير لومي',
      dragHint: 'اسحب أو استخدم الأسهم للتحريك',
      lockedBadge: 'مثبّت',
      dodgedStatus: 'انتقل لومي جانباً لإبقاء منطقة عملك واضحة.',
      clippyBanner: '📎 وضع كليبي · مساعد ساخر',
      languageLabel: 'اللغة',
      quizBank: [
        {
          question: 'في القاعة الأولى (مسابقة ليبين 2006–2046)، ما البلاط الذي يبرّد الأسقف دون مكيفات؟',
          options: [
            'بلاط إعلاني مضيء بـ LED',
            'البلاط النباتي المنقّي للهواء',
            'سخّان حراري خارجي',
          ],
          correctIndex: 1,
          explanation:
            'صحيح! يجمع البلاط النباتي بين الخزف المسامي والطحالب الطبيعية.',
        },
        {
          question: 'أي قاعة تجمع البرمجيات الحرة وويكيبيديا المجتمعية و20 دورة من ليلة المعلومات؟',
          options: [
            'القاعة II · المجموعات الشغوفة والمشاع المفتوح',
            'القاعة IV · الصدف السعيدة',
            'القاعة I · مسابقة ليبين',
          ],
          correctIndex: 0,
          explanation:
            'أحسنت! تحتفي القاعة الثانية بـ 20 عاماً من الإبداع الرقمي الجماعي والتعاون.',
        },
        {
          question: 'لماذا تُعرض الإضاءة الحيوية الحضرية (2045) في القاعة الرابعة؟',
          options: [
            'لأنها تتطلب محطة نووية مخصصة',
            'لأنها وُلدت من صدفة سعيدة في المختبر وتضيء دون كهرباء',
            'لأنها لا تعمل إلا في فيديوهات MP4',
          ],
          correctIndex: 1,
          explanation:
            'بالضبط! الأخطاء المختبرية السعيدة جزء من مجموعاتنا الغريبة لعام 2046.',
        },
      ],
    },
  },
};

export function getTranslations(lang: Language): TranslationSchema {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.fr;
}
