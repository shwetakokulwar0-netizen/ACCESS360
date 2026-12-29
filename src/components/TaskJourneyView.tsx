import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  FileCheck2,
  Flag,
  Plus,
} from 'lucide-react';
import {
  AccessNeed,
  FacilityKey,
  JourneyStep,
  Language,
  Place,
  TaskJourney,
} from '../types';
import { translations } from '../i18n/translations';
import { nandedStrings } from '../i18n/nandedStrings';
import { ALL_FACILITY_KEYS } from '../data/demoData';
import { evaluateTaskJourney, isPlaceAudited } from '../services/accessService';
import { JourneyOutcomeLabel } from './StatusIndicator';

interface TaskJourneyViewProps {
  lang: Language;
  journeys: TaskJourney[];
  places: Place[];
  needs: AccessNeed[];
  initialPlaceId?: string;
  onOpenPassport: (placeId: string) => void;
  onReportAtPlace: (placeId: string) => void;
  onOpenCampusRoute: () => void;
  onAddCustomJourneyStep: (placeId: string, step: JourneyStep) => void;
}

export const TaskJourneyView: React.FC<TaskJourneyViewProps> = ({
  lang,
  journeys,
  places,
  needs,
  initialPlaceId,
  onOpenPassport,
  onReportAtPlace,
  onOpenCampusRoute,
  onAddCustomJourneyStep,
}) => {
  const t = translations[lang];
  const ns = nandedStrings[lang];
  const initialJourney =
    journeys.find((j) => j.placeId === initialPlaceId) || journeys[0];
  const [selectedId, setSelectedId] = useState(initialJourney?.id || '');

  // Builder form for adding real Nanded place steps evaluated from user audits
  const realPlaces = places.filter((p) => !p.isDemoPlace);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [stepPlaceId, setStepPlaceId] = useState(
    realPlaces.find((p) => p.id === initialPlaceId)?.id || realPlaces[0]?.id || places[0].id
  );
  const [stepTitle, setStepTitle] = useState('');
  const [stepDesc, setStepDesc] = useState('');
  const [stepTip, setStepTip] = useState('');
  const [stepFacilities, setStepFacilities] = useState<FacilityKey[]>(['entrance']);
  const [builderError, setBuilderError] = useState<string | null>(null);
  const [builderToast, setBuilderToast] = useState<string | null>(null);

  const journey = journeys.find((j) => j.id === selectedId) || journeys[0];
  const place = places.find((p) => p.id === journey.placeId) || places[0];
  const evaluation = evaluateTaskJourney(journey, place, needs, lang);
  const placeAudited = isPlaceAudited(place);

  const toggleFacility = (key: FacilityKey) => {
    setStepFacilities((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleAddStep = (e: React.FormEvent) => {
    e.preventDefault();
    setBuilderError(null);
    if (!stepTitle.trim() || stepFacilities.length === 0) {
      setBuilderError(ns.stepMissingFields);
      return;
    }
    const newStep: JourneyStep = {
      id: `custom-step-${Date.now()}`,
      title: { en: stepTitle.trim(), hi: stepTitle.trim(), mr: stepTitle.trim() },
      description: {
        en: stepDesc.trim() || stepTitle.trim(),
        hi: stepDesc.trim() || stepTitle.trim(),
        mr: stepDesc.trim() || stepTitle.trim(),
      },
      requiredFacilities: stepFacilities,
      needsRelevance: {},
      helpTip: {
        en: stepTip.trim() || 'Recorded from user audit.',
        hi: stepTip.trim() || 'उपयोगकर्ता ऑडिट से दर्ज।',
        mr: stepTip.trim() || 'वापरकर्ता ऑडिटमधून नोंदवले.',
      },
    };
    onAddCustomJourneyStep(stepPlaceId, newStep);
    setSelectedId(`custom-${stepPlaceId}`);
    setStepTitle('');
    setStepDesc('');
    setStepTip('');
    setStepFacilities(['entrance']);
    setBuilderOpen(false);
    setBuilderToast(ns.stepAddedToast);
    setTimeout(() => setBuilderToast(null), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            {t.journey.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.journey.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setBuilderOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{ns.addStepBtn}</span>
        </button>
      </div>

      {builderToast && (
        <div
          role="status"
          className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm font-medium text-emerald-900 dark:text-emerald-200"
        >
          {builderToast}
        </div>
      )}

      {/* Custom Step Builder for Real Nanded Places */}
      {builderOpen && (
        <form
          onSubmit={handleAddStep}
          className="rounded-2xl border-2 border-teal-600/40 dark:border-teal-500/40 bg-white dark:bg-slate-900 p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {ns.addStepTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {ns.stepPlaceLabel}
              </span>
              <select
                value={stepPlaceId}
                onChange={(e) => setStepPlaceId(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                {realPlaces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {ns.stepTitleLabel}
              </span>
              <input
                type="text"
                value={stepTitle}
                onChange={(e) => setStepTitle(e.target.value)}
                placeholder={ns.stepTitlePlaceholder}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {ns.stepDescLabel}
            </span>
            <textarea
              rows={2}
              value={stepDesc}
              onChange={(e) => setStepDesc(e.target.value)}
              placeholder={ns.stepDescPlaceholder}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            />
          </label>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {ns.stepTipLabel}
            </span>
            <input
              type="text"
              value={stepTip}
              onChange={(e) => setStepTip(e.target.value)}
              placeholder={ns.stepTipPlaceholder}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            />
          </label>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {ns.stepFacilitiesLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {ALL_FACILITY_KEYS.map((key) => {
                const active = stepFacilities.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFacility(key)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-medium transition-colors ${
                      active
                        ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:border-teal-500'
                        : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {t.facilities[key]}
                  </button>
                );
              })}
            </div>
          </div>

          {builderError && (
            <p role="alert" className="text-xs font-medium text-red-700 dark:text-red-400">
              {builderError}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
            >
              {ns.saveStepBtn}
            </button>
            <button
              type="button"
              onClick={() => setBuilderOpen(false)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              {t.common.back}
            </button>
          </div>
        </form>
      )}

      {/* Task selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="group" aria-label={t.journey.selectTask}>
        {journeys.map((j) => {
          const active = j.id === journey.id;
          const jp = places.find((p) => p.id === j.placeId);
          return (
            <button
              key={j.id}
              type="button"
              onClick={() => setSelectedId(j.id)}
              aria-pressed={active}
              className={`text-left p-4 rounded-2xl border transition-colors space-y-1.5 ${
                active
                  ? 'border-teal-700 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {j.title[lang]}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {jp?.name[lang]} · {j.estimatedMinutes} {t.journey.minutes}
                {jp?.isDemoPlace ? ` · ${ns.demoSampleBadge}` : ` · ${ns.customJourneyBadge}`}
              </div>
            </button>
          );
        })}
      </div>

      {/* Verdict banner */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.journey.verdictLabel}
            </div>
            <JourneyOutcomeLabel outcome={evaluation.overall} lang={lang} large />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>
              {t.journey.estTime}: {journey.estimatedMinutes} {t.journey.minutes}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {placeAudited ? evaluation.summaryText : ns.journeyNotAuditedHint}
        </p>

        <div className="text-xs text-slate-500 dark:text-slate-400">
          {t.journey.checkedAgainst}:{' '}
          {needs.length > 0
            ? needs.map((n) => t.needs[n].label).join(' · ')
            : t.needs.wheelchair.label}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenPassport(place.id)}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <FileCheck2 className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <span>{t.journey.openPassportForPlace}</span>
          </button>
          <button
            type="button"
            onClick={() => onReportAtPlace(place.id)}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold"
          >
            <Flag className="w-4 h-4" aria-hidden="true" />
            <span>{t.journey.reportIssueHere}</span>
          </button>
          {place.id === 'place-demo-campus' && (
            <button
              type="button"
              onClick={onOpenCampusRoute}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl border border-teal-700/40 dark:border-teal-400/40 text-teal-800 dark:text-teal-300 text-sm font-semibold"
            >
              <span>{t.nav.campusRoute}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {/* Step-by-step audit */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
          {t.journey.stepByStep}
        </h2>

        <ol className="space-y-4">
          {journey.steps.map((step, idx) => {
            const ev = evaluation.steps[idx];
            const hasIssue = ev.outcome !== 'yes';
            return (
              <li
                key={step.id}
                className={`rounded-2xl border p-5 space-y-3 bg-white dark:bg-slate-900 ${
                  ev.outcome === 'no'
                    ? 'border-red-300 dark:border-red-800'
                    : ev.outcome === 'with_help'
                      ? 'border-amber-300 dark:border-amber-800'
                      : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                      0{idx + 1}.
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {step.title[lang]}
                    </h3>
                  </div>
                  <JourneyOutcomeLabel outcome={ev.outcome} lang={lang} />
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {step.description[lang]}
                </p>

                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {ev.checkedFacilities
                    .map((fk) => `${t.facilities[fk]}: ${t.statuses[place.facilities[fk].status]}`)
                    .join(' · ')}
                </div>

                {hasIssue && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 text-xs space-y-1.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                      <span>{t.journey.whyFailed}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{ev.reasonText}</p>
                  </div>
                )}

                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{t.journey.helpTip}:</span>{' '}
                  {step.helpTip[lang]}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};
