import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  HelpCircle,
  XCircle,
} from 'lucide-react';
import { FacilityStatus, JourneyOutcome, Language } from '../types';
import { translations } from '../i18n/translations';

// Always pairs icon + explicit text label + accessible color contrast (never hue alone).

export const FacilityStatusLabel: React.FC<{
  status: FacilityStatus;
  lang: Language;
  isStale?: boolean;
}> = ({ status, lang, isStale = false }) => {
  const t = translations[lang];

  const icon =
    status === 'available' ? (
      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
    ) : status === 'unavailable' ? (
      <XCircle className="w-4 h-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
    ) : (
      <HelpCircle className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-400" aria-hidden="true" />
    );

  const textColor =
    status === 'available'
      ? 'text-emerald-800 dark:text-emerald-300'
      : status === 'unavailable'
        ? 'text-red-800 dark:text-red-300'
        : 'text-slate-700 dark:text-slate-300';

  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium ${textColor}`}>
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        {icon}
        <span>{t.statuses[status]}</span>
      </span>
      {isStale && (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-300 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.common.needsRecheck}</span>
        </span>
      )}
    </span>
  );
};

export const JourneyOutcomeLabel: React.FC<{
  outcome: JourneyOutcome;
  lang: Language;
  large?: boolean;
}> = ({ outcome, lang, large = false }) => {
  const t = translations[lang];
  const cfg = {
    yes: {
      icon: CheckCircle2,
      text: t.journey.outcomeYes,
      cls: 'text-emerald-800 dark:text-emerald-300',
    },
    with_help: {
      icon: AlertTriangle,
      text: t.journey.outcomeWithHelp,
      cls: 'text-amber-800 dark:text-amber-300',
    },
    no: {
      icon: XCircle,
      text: t.journey.outcomeNo,
      cls: 'text-red-800 dark:text-red-300',
    },
    unknown: {
      icon: HelpCircle,
      text: t.journey.outcomeUnknown,
      cls: 'text-slate-700 dark:text-slate-300',
    },
  }[outcome];

  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-2 font-semibold ${cfg.cls} ${
        large ? 'text-lg md:text-xl' : 'text-sm'
      }`}
    >
      <Icon className={large ? 'w-6 h-6 shrink-0' : 'w-4 h-4 shrink-0'} aria-hidden="true" />
      <span>{cfg.text}</span>
    </span>
  );
};
