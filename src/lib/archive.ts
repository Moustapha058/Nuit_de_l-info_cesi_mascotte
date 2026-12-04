import { getTranslations, type Language } from './i18n';

export const archiveKeys = {
  curator: 'ecoCurator', email: 'ecoEmail', year: 'ecoYear', projectName: 'ecoProjectName',
  description: 'ecoDescription', goal: 'ecoGoal',
} as const;
export type ArchiveField = keyof typeof archiveKeys;
type Draft = Record<(typeof archiveKeys)[ArchiveField], string>;
export const fields = Object.keys(archiveKeys) as ArchiveField[];

export const archiveCopy = {
  fr: {
    curator: 'Nom du conservateur ou du visiteur', year: 'Année de l’invention', description: 'Description de la réussite',
    nameError: 'Nom : saisissez au moins deux lettres. Espaces, apostrophes et traits d’union sont acceptés.',
    yearError: 'Année : saisissez un entier entre 2006 et 2046.', descriptionError: 'Description : ajoutez au moins 20 caractères.',
    emailError: 'Email : vérifiez le domaine, le signe @ et les espaces (nom@domaine.fr).',
    fix: 'Corriger avec Lumi', visitor: 'Visiteur', note: 'Cette archive conserve la trace de cette réussite pour les visiteurs de 2046.',
    done: 'Archive corrigée ! Relisez la contribution avant son dépôt. +15 XP',
  },
  en: {
    curator: 'Curator or visitor name', year: 'Year of invention', description: 'Achievement description',
    nameError: 'Name: enter at least two letters. Spaces, apostrophes and hyphens are accepted.',
    yearError: 'Year: enter a whole number from 2006 to 2046.', descriptionError: 'Description: enter at least 20 characters.',
    emailError: 'Email: check the domain, @ sign and spaces (name@domain.com).',
    fix: 'Correct with Lumi', visitor: 'Visitor', note: 'This archive preserves the story of this achievement for visitors in 2046.',
    done: 'Archive corrected! Review your contribution before submitting. +15 XP',
  },
  ar: {
    curator: 'اسم أمين المتحف أو الزائر', year: 'سنة الاختراع', description: 'وصف الإنجاز',
    nameError: 'الاسم: أدخل حرفين على الأقل. يُسمح بالمسافات والشرطات والفواصل العليا.',
    yearError: 'السنة: أدخل عدداً صحيحاً بين 2006 و2046.', descriptionError: 'الوصف: أدخل 20 محرفاً على الأقل.',
    emailError: 'البريد: تحقق من النطاق وعلامة @ والمسافات (name@domain.com).',
    fix: 'التصحيح مع لومي', visitor: 'زائر', note: 'يحفظ هذا الأرشيف قصة هذا الإنجاز لزوار المتحف في عام 2046.',
    done: 'تم تصحيح الأرشيف! راجع المساهمة قبل إيداعها. حصلت على 15 نقطة خبرة.',
  },
};

const domainTypos: Record<string, string> = { 'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'hotmal.com': 'hotmail.com' };
const emailPattern = /^[A-Z0-9_%+-]+(?:\.[A-Z0-9_%+-]+)*@(?:[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?\.)+[A-Z]{2,}$/i;
function validEmail(value: string) {
  return emailPattern.test(value) && !Object.hasOwn(domainTypos, value.split('@')[1].toLowerCase());
}
function validName(value: string) {
  return /^[\p{L}\p{M}]+(?:[ ’'-][\p{L}\p{M}]+)*$/u.test(value) && (value.match(/\p{L}/gu)?.length ?? 0) >= 2;
}

export function archiveError(field: ArchiveField, value: string, language: Language) {
  const c = archiveCopy[language];
  const t = getTranslations(language).ecoForm;
  switch (field) {
    case 'curator': return validName(value.trim()) ? '' : c.nameError;
    case 'year': return /^\d{4}$/.test(value) && +value >= 2006 && +value <= 2046 ? '' : c.yearError;
    case 'email': return validEmail(value) ? '' : c.emailError;
    case 'description': return Array.from(value.trim()).length >= 20 ? '' : c.descriptionError;
    case 'projectName': return value.trim() ? '' : t.projectErrorEmpty;
    case 'goal': return value.trim() ? '' : t.goalErrorEmpty;
  }
}

export function repairArchive(draft: Draft, language: Language): Draft {
  const c = archiveCopy[language];
  const t = getTranslations(language).ecoForm;
  const name = draft.ecoCurator.trim().replace(/[^\p{L}\p{M} ’'-]/gu, '').replace(/\s+/g, ' ');
  const address = draft.ecoEmail.replace(/\s/g, '');
  const [local, domain = 'exemple.fr'] = address.split('@');
  const candidate = local + '@' + (domainTypos[domain.toLowerCase()] ?? domain);
  const year = draft.ecoYear.trim() && Number(draft.ecoYear);
  const title = draft.ecoProjectName.trim() || t.projectSample;
  return {
    ecoCurator: validName(name) ? name : c.visitor,
    ecoEmail: validEmail(address) ? address : validEmail(candidate) ? candidate : 'archive@exemple.fr',
    ecoYear: String(year !== '' && Number.isFinite(year) ? Math.max(2006, Math.min(2046, Math.round(year))) : 2026),
    ecoDescription: archiveError('description', draft.ecoDescription, language)
      ? [draft.ecoDescription.trim() || title, c.note].join(' — ') : draft.ecoDescription.trim(),
    ecoProjectName: title, ecoGoal: draft.ecoGoal || t.goals[0].value,
  };
}
