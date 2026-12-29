import React, { useEffect, useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  Compass,
  Ear,
  Eye,
  Flag,
  HeartHandshake,
  HelpCircle,
  Route,
  Users,
  X,
} from 'lucide-react';
import { AccessNeed, Language } from '../types';
import { translations } from '../i18n/translations';
import { uiSimple } from '../i18n/uiSimple';

interface WelcomeGuideModalProps {
  open: boolean;
  lang: Language;
  selectedNeeds: AccessNeed[];
  onChangeLanguage: (lang: Language) => void;
  onToggleNeed: (need: AccessNeed) => void;
  onClose: () => void;
}

const NEED_OPTIONS: Array<{ id: AccessNeed; icon: React.FC<{ className?: string }> }> = [
  { id: 'wheelchair', icon: Accessibility },
  { id: 'visual', icon: Eye },
  { id: 'hearing', icon: Ear },
  { id: 'elderly', icon: Users },
  { id: 'caregiver', icon: HeartHandshake },
];

export const WelcomeGuideModal: React.FC<WelcomeGuideModalProps> = ({
  open,
  lang,
  selectedNeeds,
  onChangeLanguage,
  onToggleNeed,
  onClose,
}) => {
  const [step, setStep] = useState(0);
  const t = translations[lang];
  const s = uiSimple[lang];

  useEffect(() => {
    if (!open) return;
    setStep(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-guide-title"
    >
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
        {/* Header with step dots & close */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div className="flex items-center gap-2" aria-label={`${s.stepOf} ${step + 1} / 3`}>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  idx === step
                    ? 'w-8 bg-teal-600 dark:bg-teal-400'
                    : idx < step
                      ? 'w-2.5 bg-teal-300 dark:bg-teal-700'
                      : 'w-2.5 bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
            <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono-num">
              {step + 1}/3
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={s.welcomeSkip}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 pt-2 space-y-5">
          {step === 0 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h2
                  id="welcome-guide-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50"
                >
                  {s.welcomeStep1Title}
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {s.welcomeStep1Body}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3" role="group" aria-label={t.common.language}>
                {([
                  { code: 'en', label: 'English', sub: 'EN' },
                  { code: 'hi', label: 'हिन्दी', sub: 'HI' },
                  { code: 'mr', label: 'मराठी', sub: 'MR' },
                ] as Array<{ code: Language; label: string; sub: string }>).map((l) => {
                  const active = lang === l.code;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeLanguage(l.code)}
                      className={`min-h-[72px] p-3 rounded-2xl border-2 text-center transition-colors ${
                        active
                          ? 'border-teal-600 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="font-display text-base font-bold">{l.label}</div>
                      <div className="text-xs opacity-70">{l.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h2
                  id="welcome-guide-title"
                  className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50"
                >
                  {s.welcomeStep2Title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {s.welcomeStep2Body}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {NEED_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = selectedNeeds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggleNeed(opt.id)}
                      className={`flex items-center gap-3 min-h-[56px] px-4 py-2.5 rounded-2xl border-2 text-left transition-colors ${
                        active
                          ? 'border-teal-600 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-100'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <Icon className="w-5 h-5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span className="text-sm font-semibold">{t.needs[opt.id].label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h2
                  id="welcome-guide-title"
                  className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50"
                >
                  {s.welcomeStep3Title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {s.welcomeStep3Body}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-sm">
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100 font-semibold">
                  <Compass className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{s.bigFindTitle}</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100 font-semibold">
                  <Route className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{s.bigCheckTitle}</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-100 font-semibold">
                  <Flag className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{s.bigReportTitle}</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-100 font-semibold">
                  <HelpCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{s.bigHelpTitle}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-xl p-3 leading-relaxed">
                {s.welcomeStep3Note}
              </p>
            </div>
          )}

          {/* Footer actions */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {step === 0 ? (
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {s.welcomeSkip}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep((v) => Math.max(0, v - 1))}
                className="inline-flex items-center gap-1.5 min-h-[46px] px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{s.welcomeBack}</span>
              </button>
            )}

            {step < 2 ? (
              <button
                type="button"
                onClick={() => setStep((v) => Math.min(2, v + 1))}
                className="inline-flex items-center gap-1.5 min-h-[48px] px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-bold"
              >
                <span>{s.welcomeNext}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 min-h-[48px] px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-bold"
              >
                <span>{s.welcomeStart}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
