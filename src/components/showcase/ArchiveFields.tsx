'use client';

import { archiveCopy, archiveError, archiveKeys, fields, type ArchiveField } from '@/lib/archive';
import { getTranslations, type Language } from '@/lib/i18n';
import { useMascotStore } from '@/store/useMascotStore';

export function ArchiveRepair({ language }: { language: Language }) {
  const repair = useMascotStore(s => s.fixEcoForm);
  return <button tabIndex={0} type="button" onClick={repair} className="rounded-lg border border-[#D4A359] px-3 py-2 text-start text-sm text-[#D4A359]">{archiveCopy[language].fix}</button>;
}

function ArchiveInput({ field, language }: { field: ArchiveField; language: Language }) {
  const value = useMascotStore(s => s[archiveKeys[field]]);
  const reported = useMascotStore(s => Boolean(s.ecoErrors[field]));
  const change = useMascotStore(s => s.setEcoField);
  const validate = useMascotStore(s => s.triggerFormError);
  const t = getTranslations(language).ecoForm;
  const c = archiveCopy[language];
  const labels = { ...c, projectName: t.projectLabel, email: t.emailLabel, goal: t.goalLabel };
  const error = archiveError(field, value, language);
  const ids = { projectName: 'eco-project-name', email: 'eco-contact-email', goal: 'eco-sobriety-goal' };
  const id = field in ids ? ids[field as keyof typeof ids] : 'eco-' + field;
  const props = {
    id, required: true, value, 'aria-invalid': reported && Boolean(error),
    'aria-describedby': reported && error ? id + '-error' : undefined,
    onBlur: () => validate(field),
    className: 'w-full rounded-xl border bg-[#161B24] px-3 py-2 text-sm ' +
      (reported && error ? 'border-amber-400' : !error ? 'border-[#34D399]' : 'border-white/20'),
  };
  return <div className={field === 'description' ? 'space-y-2 md:col-span-2' : 'space-y-2'}>
    <label className="block text-sm font-semibold" htmlFor={id}>{labels[field]}</label>
    {field === 'description' ? <textarea {...props} rows={3} minLength={20} onChange={e => change(field, e.target.value)} />
      : field === 'goal' ? <select {...props} onChange={e => change(field, e.target.value)}>
          <option value="">{t.goalPlaceholder}</option>
          {t.goals.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
        </select>
      : <input {...props} type={field === 'email' ? 'text' : field === 'year' ? 'number' : 'text'}
          inputMode={field === 'email' ? 'email' : undefined} dir={field === 'email' ? 'ltr' : undefined}
          autoComplete={field === 'email' ? 'email' : field === 'curator' ? 'name' : undefined}
          min={field === 'year' ? 2006 : undefined} max={field === 'year' ? 2046 : undefined}
          onChange={e => change(field, e.target.value)} />}
    <div aria-live="polite" id={id + '-error'} className="text-xs text-amber-300">{reported && error}</div>
    {reported && error && <ArchiveRepair language={language} />}
  </div>;
}

export function ArchiveFields({ language }: { language: Language }) {
  return <div className="grid gap-4 md:grid-cols-2">{fields.map(field =>
    <ArchiveInput key={field} field={field} language={language} />)}</div>;
}
