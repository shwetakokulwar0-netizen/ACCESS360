import React from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GuidedDemoState, Language } from '../types';
import { translations } from '../i18n/translations';

interface GuidedDemoBarProps {
  lang: Language;
  state: GuidedDemoState;
  onGoStep: (index: number) => void;
  onTriggerStepAction: (index: number) => void;
  onExit: () => void;
}

export const GuidedDemoBar: React.FC<GuidedDemoBarProps> = ({
  lang,
  state,
  onGoStep,
  onTriggerStepAction,
  onExit,
}) => {
  if (!state.active) return null;
  const t = translations[lang];
  const steps = t.guidedDemo.steps;
  const current = steps[state.stepIndex] || steps[0];

  return (
    <aside
      aria-label={t.guidedDemo.title}
      className="no-print mb-6 rounded-2xl border-2 border-teal-700 dark:border-teal-400 bg-teal-50/90 dark:bg-teal-950/60 p-4 sm:p-5 space-y-3"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-teal-800 dark:text-teal-300 font-mono-num">
            {t.guidedDemo.title} · {t.guidedDemo.stepOf} {state.stepIndex + 1}/{steps.length}
          </div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            {current.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onExit}
          aria-label={t.guidedDemo.exitBtn}
          className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-900/60"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          <span>{t.guidedDemo.exitBtn}</span>
        </button>
      </div>

      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
        {current.desc}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={state.stepIndex === 0}
            onClick={() => onGoStep(state.stepIndex - 1)}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 disabled:opacity-40"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.common.previous}</span>
          </button>
          <button
            type="button"
            disabled={state.stepIndex >= steps.length - 1}
            onClick={() => onGoStep(state.stepIndex + 1)}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 disabled:opacity-40"
          >
            <span>{t.common.next}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onTriggerStepAction(state.stepIndex)}
          className="min-h-[40px] px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold whitespace-nowrap"
        >
          {current.actionLabel}
        </button>
      </div>
    </aside>
  );
};
