'use client';

import { LumiActions } from './LumiActions';
import { useEffect, useRef } from 'react';
import { getTranslations, type Language } from '@/lib/i18n';
import { useMascotStore } from '@/store/useMascotStore';

const labels = {
  fr: ['Panneau de contrôle Lumi', 'Activer Lumi', 'Masquer Lumi', 'Synthèse vocale', 'Activée', 'Désactivée', '30 s'],
  en: ['Lumi control panel', 'Enable Lumi', 'Hide Lumi', 'Speech audio', 'On', 'Off', '30 s'],
  ar: ['لوحة تحكم لومي', 'تفعيل لومي', 'إخفاء لومي', 'النطق الصوتي', 'مفعّل', 'متوقف', '٣٠ ثانية'],
};
const modes = ['discreet', 'balanced', 'chatty', 'clippy'] as const;

export function LumiControls({ language }: { language: Language }) {
  const panel = useRef<HTMLDetailsElement>(null);
  const t = getTranslations(language);
  const [title, show, hide, audio, on, off, duration] = labels[language];
  const mode = useMascotStore(s => s.intrusionLevel);
  const positionLocked = useMascotStore(s => s.isPositionLocked);
  const togglePositionLock = useMascotStore(s => s.togglePositionLock);
  const previous = useMascotStore(s => s.lastActiveIntrusionLevel);
  const sound = useMascotStore(s => s.soundEnabled);
  const change = useMascotStore(s => s.setIntrusionLevel);
  const toggleSound = useMascotStore(s => s.toggleSound);
  const silence = useMascotStore(s => s.silenceAndCollapse);
  const pause = useMascotStore(s => s.resumeSoundAfterPause);
  const hidden = mode === 'muted';

  useEffect(() => {
    if (pause === null || !hidden) return;
    const timer = window.setTimeout(() => {
      change(previous);
    }, 30000);
    return () => window.clearTimeout(timer);
  }, [pause, hidden, previous, change]);

  return (
    <details ref={panel} dir={t.dir} className="mx-auto max-h-[65dvh] max-w-6xl overflow-y-auto border-t border-[#D4A359]/40 px-4 text-sm">
      <summary className="cursor-pointer py-2 font-semibold text-[#D4A359]">{title}</summary>
      <div className="flex flex-wrap items-center gap-3 pb-3 [&_button]:rounded-lg [&_button]:border [&_button]:border-[#D4A359]/40 [&_button]:px-3 [&_button]:py-2 [&_button:disabled]:opacity-50">
        <button tabIndex={0} type="button" onClick={() => {
          window.speechSynthesis?.cancel();
          change(hidden ? previous : 'muted');
        }}>{hidden ? show : hide}</button>
        <button tabIndex={0} type="button" disabled={hidden} aria-pressed={sound} onClick={() => {
          window.speechSynthesis?.cancel();
          toggleSound();
        }}>{audio} · {sound ? on : off}</button>
        <button tabIndex={0} type="button" disabled={hidden} onClick={() => {
          window.speechSynthesis?.cancel();
          silence();
        }}>{t.widget.silenceOneClick} · {duration}</button>
        <button tabIndex={0} type="button" aria-pressed={positionLocked} onClick={togglePositionLock}>{t.widget.lockPositionLabel}</button>
        <label className="flex flex-wrap items-center gap-2">{t.widget.intrusionLabel}
          <select className="rounded border border-[#D4A359]/50 bg-[#161B24] p-2" disabled={hidden} value={hidden ? previous : mode}
            onChange={event => {
              const next = modes.find(value => value === event.target.value);
              if (next) change(next);
            }}>
            {modes.map(value => <option key={value} value={value}>{t.intrusion[value].label}</option>)}
          </select>
        </label>
      </div>
      <p className="pb-2 text-xs text-slate-300">{t.widget.keyboardShortcut}</p>
      <LumiActions language={language} onNavigate={() => { if (panel.current) panel.current.open = false; }} />
    </details>
  );
}
