import React, { useState } from 'react';
import { Check, User, Building2 } from 'lucide-react';
import { AccessNeed, Language, UserRole } from '../types';
import { translations } from '../i18n/translations';

interface OnboardingViewProps {
  lang: Language;
  initialNeeds: AccessNeed[];
  initialRole: UserRole;
  initialName: string;
  onChangeLanguage: (lang: Language) => void;
  onSave: (data: { needs: AccessNeed[]; role: UserRole; name: string }) => void;
  onSkip: () => void;
}

const NEED_LIST: AccessNeed[] = ['wheelchair', 'visual', 'hearing', 'elderly', 'caregiver'];

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  lang,
  initialNeeds,
  initialRole,
  initialName,
  onChangeLanguage,
  onSave,
  onSkip,
}) => {
  const t = translations[lang];
  const [selectedNeeds, setSelectedNeeds] = useState<AccessNeed[]>(initialNeeds);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [name, setName] = useState(initialName);

  const toggleNeed = (need: AccessNeed) => {
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]
    );
  };

  return (
    <div className="max-w-3xl mx-auto py-4 md:py-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 text-balance">
            {t.onboarding.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {t.onboarding.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[44px] px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 rounded-lg border border-slate-300 dark:border-slate-700 whitespace-nowrap shrink-0"
        >
          {t.common.skip}
        </button>
      </div>

      {/* Language selector */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {t.common.language}
        </h2>
        <div className="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 gap-1" role="group" aria-label={t.common.language}>
          {([
            { code: 'en', label: 'English' },
            { code: 'hi', label: 'हिन्दी' },
            { code: 'mr', label: 'मराठी' },
          ] as Array<{ code: Language; label: string }>).map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => onChangeLanguage(opt.code)}
              aria-pressed={lang === opt.code}
              className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                lang === opt.code
                  ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Needs multi-select */}
      <section className="space-y-3">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.onboarding.stepNeeds}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t.onboarding.selectNeedsHint}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {NEED_LIST.map((need) => {
            const active = selectedNeeds.includes(need);
            return (
              <button
                key={need}
                type="button"
                onClick={() => toggleNeed(need)}
                aria-pressed={active}
                className={`text-left min-h-[72px] p-4 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                  active
                    ? 'border-teal-700 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                    {t.needs[need].label}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.needs[need].desc}
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                    active
                      ? 'bg-teal-700 dark:bg-teal-400 border-teal-700 dark:border-teal-400 text-white dark:text-slate-950'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {active && <Check className="w-4 h-4" />}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Role selector */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t.onboarding.stepRole}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {([
            { key: 'user', icon: User, title: t.onboarding.roleUserTitle, desc: t.onboarding.roleUserDesc },
            { key: 'manager', icon: Building2, title: t.onboarding.roleManagerTitle, desc: t.onboarding.roleManagerDesc },
          ] as const).map((item) => {
            const Icon = item.icon;
            const active = role === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setRole(item.key)}
                aria-pressed={active}
                className={`text-left p-4 rounded-xl border transition-colors space-y-2 ${
                  active
                    ? 'border-teal-700 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  {active && <Check className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />}
                </div>
                <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">{item.title}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Optional name */}
      <section className="space-y-2">
        <label htmlFor="onboard-name" className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
          {t.onboarding.nameLabel}
        </label>
        <input
          id="onboard-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.onboarding.namePlaceholder}
          className="w-full max-w-md min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
        />
      </section>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onSave({ needs: selectedNeeds, role, name: name.trim() || 'Visitor' })}
          className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 font-semibold text-sm whitespace-nowrap"
        >
          {t.onboarding.saveAndContinue}
        </button>
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[48px] px-5 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          {t.common.skip}
        </button>
      </div>
    </div>
  );
};
