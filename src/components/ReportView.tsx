import React, { useMemo, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ClipboardList,
  Flag,
  HelpCircle,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Upload,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  BarrierCategory,
  BarrierReport,
  BarrierSeverity,
  DemoUser,
  Language,
  Place,
  ReportStatus,
  VoteValue,
} from '../types';
import { translations } from '../i18n/translations';
import { categoryToFacility, suggestBarrierFromText } from '../services/accessService';
import { apiClient } from '../services/apiClient';
import { saveMediaBlob } from '../services/idbService';
import { PrivacyBlurCanvas } from './PrivacyBlurCanvas';
import { VoiceInputButton } from './VoiceInputButton';
import { IdbImage } from './IdbMedia';

interface ReportViewProps {
  lang: Language;
  places: Place[];
  reports: BarrierReport[];
  demoUsers: DemoUser[];
  activeUserId: string;
  defaultPlaceId?: string;
  onSwitchUser: (userId: string) => void;
  onCreateReport: (report: BarrierReport) => void;
  onVote: (reportId: string, vote: VoteValue) => void;
  onOpenPassport: (placeId: string) => void;
}

const BARRIER_CATEGORIES: BarrierCategory[] = [
  'blocked_ramp',
  'broken_lift',
  'stairs_no_alt',
  'narrow_pathway',
  'parking_blocked',
  'missing_signage',
  'uneven_path',
  'steep_ramp',
  'no_tactile',
  'toilet_issue',
  'lighting_issue',
  'other',
];

const TRACKER_STEPS: ReportStatus[] = ['reported', 'verified', 'sent', 'fixed'];

type ReportTab = 'submit' | 'community' | 'my_reports';

function generateReportCode(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `RPT-${year}-${suffix}`;
}

function nowTimeString(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export const ReportView: React.FC<ReportViewProps> = ({
  lang,
  places,
  reports,
  demoUsers,
  activeUserId,
  defaultPlaceId,
  onSwitchUser,
  onCreateReport,
  onVote,
  onOpenPassport,
}) => {
  const t = translations[lang];
  const [tab, setTab] = useState<ReportTab>('submit');
  const [placeId, setPlaceId] = useState(defaultPlaceId || places[1]?.id || places[0].id);
  const [category, setCategory] = useState<BarrierCategory>('broken_lift');
  const [severity, setSeverity] = useState<BarrierSeverity>('high');
  const [description, setDescription] = useState('');
  const [observedDate, setObservedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [observedTime, setObservedTime] = useState(() => nowTimeString());
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [blurredBlob, setBlurredBlob] = useState<Blob | null>(null);
  const [wasBlurred, setWasBlurred] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{
    category: BarrierCategory;
    severity: BarrierSeverity;
    reason?: string;
    source?: 'gemini' | 'local';
  } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [lastCreatedCode, setLastCreatedCode] = useState<string | null>(null);

  const activeUser = demoUsers.find((u) => u.id === activeUserId) || demoUsers[0];

  const handleAiSuggest = async () => {
    const text = description.trim() || category;
    setAiLoading(true);
    try {
      const apiResult = await apiClient.analyzeBarrier(text, lang);
      if (apiResult?.available && apiResult.category && apiResult.severity) {
        setAiSuggestion({
          category: apiResult.category,
          severity: apiResult.severity,
          reason: apiResult.reason,
          source: 'gemini',
        });
        setCategory(apiResult.category);
        setSeverity(apiResult.severity);
        return;
      }
      const fallback = suggestBarrierFromText(text);
      setAiSuggestion({ ...fallback, source: 'local' });
      setCategory(fallback.category);
      setSeverity(fallback.severity);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setLastCreatedCode(null);

    if (!placeId || !category || !severity || !observedDate || !description.trim()) {
      setFormError(t.common.errorRequired);
      return;
    }

    let photoIdbKey: string | undefined;
    if (blurredBlob || photoFile) {
      photoIdbKey = `report-before-${Date.now()}`;
      await saveMediaBlob(photoIdbKey, blurredBlob || photoFile!);
    }

    const reportCode = generateReportCode();
    const newReport: BarrierReport = {
      id: `rep-${Date.now()}`,
      code: reportCode,
      isDemo: false,
      placeId,
      category,
      facilityKey: categoryToFacility(category),
      severity,
      description: description.trim(),
      reporterId: activeUser.id,
      reporterName: activeUser.name,
      createdAt: observedDate,
      reportedTime: observedTime,
      updatedAt: observedDate,
      status: 'reported',
      photoIdbKey,
      photoBlurred: wasBlurred,
      aiSuggestedCategory: aiSuggestion?.category,
      aiSuggestedSeverity: aiSuggestion?.severity,
      votes: { [activeUser.id]: 'yes' },
      replies: [],
    };

    onCreateReport(newReport);
    setDescription('');
    setPhotoFile(null);
    setBlurredBlob(null);
    setWasBlurred(false);
    setAiSuggestion(null);
    setObservedDate(new Date().toISOString().split('T')[0]);
    setObservedTime(nowTimeString());
    setLastCreatedCode(reportCode);
  };

  const sortedReports = useMemo(
    () => [...reports].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [reports]
  );

  const myReports = useMemo(
    () => sortedReports.filter((r) => r.reporterId === activeUserId),
    [sortedReports, activeUserId]
  );

  const renderReportCard = (rep: BarrierReport, showTimelineDates: boolean) => {
    const place = places.find((p) => p.id === rep.placeId);
    const yesCount = Object.values(rep.votes).filter((v) => v === 'yes').length;
    const noCount = Object.values(rep.votes).filter((v) => v === 'no').length;
    const unsureCount = Object.values(rep.votes).filter((v) => v === 'unsure').length;
    const myVote = rep.votes[activeUserId];
    const remaining = Math.max(0, 3 - yesCount);
    const stageIdx = TRACKER_STEPS.indexOf(rep.status);

    const stepDates: Record<ReportStatus, string | undefined> = {
      reported: rep.reportedTime ? `${rep.createdAt} ${rep.reportedTime}` : rep.createdAt,
      verified: rep.verifiedAt,
      sent: rep.sentToFacilityAt,
      fixed: rep.fixedAt,
    };

    return (
      <article
        key={rep.id}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5">
              {rep.code && (
                <>
                  <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-300">
                    {rep.code}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {place && (
                <button
                  type="button"
                  onClick={() => onOpenPassport(place.id)}
                  className="font-semibold text-teal-800 dark:text-teal-300 hover:underline"
                >
                  {place.name[lang]}
                </button>
              )}
              <span aria-hidden="true">·</span>
              <span>{t.severities[rep.severity]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">
                {rep.createdAt}
                {rep.reportedTime ? ` ${rep.reportedTime}` : ''}
              </span>
              {rep.isDemo && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{t.demoBadge}</span>
                </>
              )}
              {rep.photoBlurred && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{t.report.blurDoneBadge}</span>
                </>
              )}
            </div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {t.barrierCategories[rep.category]}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200 shrink-0">
            {rep.status === 'fixed' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            ) : rep.status === 'verified' || rep.status === 'sent' ? (
              <XCircle className="w-4 h-4 text-red-700 dark:text-red-400" aria-hidden="true" />
            ) : (
              <HelpCircle className="w-4 h-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            )}
            <span>{t.reportStatuses[rep.status]}</span>
          </span>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {rep.description}
        </p>

        {/* Before / After photos */}
        {(rep.photoIdbKey || rep.afterPhotoIdbKey) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rep.photoIdbKey && (
              <figure className="space-y-1">
                <IdbImage
                  idbKey={rep.photoIdbKey}
                  alt={`${t.report.beforePhoto}: ${t.barrierCategories[rep.category]}`}
                  className="w-full h-44 object-cover rounded-xl border border-slate-200 dark:border-slate-800"
                />
                <figcaption className="text-xs text-slate-500 dark:text-slate-400">
                  {t.report.beforePhoto}
                </figcaption>
              </figure>
            )}
            {rep.afterPhotoIdbKey && (
              <figure className="space-y-1">
                <IdbImage
                  idbKey={rep.afterPhotoIdbKey}
                  alt={`${t.report.afterPhoto}: ${t.barrierCategories[rep.category]}`}
                  className="w-full h-44 object-cover rounded-xl border border-emerald-300 dark:border-emerald-800"
                />
                <figcaption className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  {t.report.afterPhoto}
                </figcaption>
              </figure>
            )}
          </div>
        )}

        {/* Fix tracker timeline */}
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.report.fixTrackerTitle}
          </div>
          <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {TRACKER_STEPS.map((st, idx) => {
              const done = idx <= stageIdx;
              const dt = stepDates[st];
              return (
                <li
                  key={st}
                  className={`py-2 px-2.5 rounded-lg border text-center space-y-0.5 ${
                    done
                      ? st === 'fixed'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 font-medium'
                        : 'bg-teal-50 dark:bg-teal-950/40 border-teal-500 dark:border-teal-600 text-teal-900 dark:text-teal-200 font-medium'
                      : 'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500'
                  }`}
                >
                  <div>{t.reportStatuses[st]}</div>
                  {showTimelineDates && dt && (
                    <div className="font-mono-num text-[11px] opacity-80">{dt}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {/* Community voting controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
            <div className="font-medium text-slate-800 dark:text-slate-200">
              {t.report.verifyPrompt}
            </div>
            <div className="font-mono-num">
              {yesCount}/3 {t.report.voteYes} · {noCount} {t.report.voteNo} · {unsureCount} {t.report.voteUnsure}
              {remaining > 0 && rep.status === 'reported' && (
                <span> · {remaining} {t.report.confirmationsNeeded}</span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {([
              { v: 'yes', label: t.report.voteYes, icon: ThumbsUp },
              { v: 'no', label: t.report.voteNo, icon: ThumbsDown },
              { v: 'unsure', label: t.report.voteUnsure, icon: HelpCircle },
            ] as const).map((opt) => {
              const Icon = opt.icon;
              const selected = myVote === opt.v;
              return (
                <button
                  key={opt.v}
                  type="button"
                  onClick={() => onVote(rep.id, opt.v)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                    selected
                      ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 border-teal-700 dark:border-teal-500'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Manager replies */}
        {rep.replies.length > 0 && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            {rep.replies.map((reply, i) => (
              <div key={i} className="text-xs bg-slate-50 dark:bg-slate-800/70 rounded-lg p-3 space-y-1">
                <div className="font-semibold text-slate-800 dark:text-slate-200">
                  {reply.authorName} · <span className="font-mono-num font-normal text-slate-500">{reply.createdAt}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">{reply.text}</p>
              </div>
            ))}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t.report.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.report.subtitle}</p>
        <p className="text-xs text-teal-800 dark:text-teal-300">{t.report.liveStatusImpact}</p>
      </div>

      {/* Mode Tabs */}
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 gap-1" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'submit'}
          onClick={() => setTab('submit')}
          className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap ${
            tab === 'submit'
              ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          <Flag className="w-4 h-4" aria-hidden="true" />
          <span>{t.report.tabSubmit}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'community'}
          onClick={() => setTab('community')}
          className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap ${
            tab === 'community'
              ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          <ThumbsUp className="w-4 h-4" aria-hidden="true" />
          <span>{t.report.tabCommunity} ({reports.length})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'my_reports'}
          onClick={() => setTab('my_reports')}
          className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap ${
            tab === 'my_reports'
              ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          <ClipboardList className="w-4 h-4" aria-hidden="true" />
          <span>{t.report.tabMyReports} ({myReports.length})</span>
        </button>
      </div>

      {/* Report Submission Form */}
      {tab === 'submit' && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="rep-place" className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.report.placeLabel}
              </label>
              <select
                id="rep-place"
                value={placeId}
                onChange={(e) => setPlaceId(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                {places.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rep-cat" className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.report.categoryLabel}
              </label>
              <select
                id="rep-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as BarrierCategory)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                {BARRIER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {t.barrierCategories[c]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rep-sev" className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.report.severityLabel}
              </label>
              <select
                id="rep-sev"
                value={severity}
                onChange={(e) => setSeverity(e.target.value as BarrierSeverity)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                {(['low', 'medium', 'high'] as BarrierSeverity[]).map((s) => (
                  <option key={s} value={s}>
                    {t.severities[s]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.report.dateLabel}
              </span>
              <input
                type="date"
                required
                value={observedDate}
                onChange={(e) => setObservedDate(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-num text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.report.timeLabel}
              </span>
              <input
                type="time"
                value={observedTime}
                onChange={(e) => setObservedTime(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono-num text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="rep-desc" className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.report.descLabel}
              </label>
              <VoiceInputButton
                lang={lang}
                onResult={(spoken) =>
                  setDescription((prev) => (prev ? `${prev} ${spoken}` : spoken))
                }
              />
            </div>
            <textarea
              id="rep-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.report.descPlaceholder}
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAiSuggest}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-teal-700/40 dark:border-teal-400/40 bg-teal-50/70 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 text-xs font-semibold disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{aiLoading ? t.common.loading : t.report.aiSuggestBtn}</span>
              </button>
              {aiSuggestion && (
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {t.report.aiApplied}: {t.barrierCategories[aiSuggestion.category]} · {t.severities[aiSuggestion.severity]}
                  {aiSuggestion.reason ? ` — ${aiSuggestion.reason}` : ''}
                  {aiSuggestion.source === 'gemini' ? ' (Gemini AI)' : ''} — <strong>{t.report.aiSuggestedNote}</strong>
                </span>
              )}
            </div>
          </div>

          {/* Photo upload OR camera capture + Privacy blur canvas */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="space-y-1">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.report.photoLabel}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400">{t.report.photoHint}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <label className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
                <Upload className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <span>{photoFile ? photoFile.name : t.common.uploadPhoto}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setPhotoFile(f);
                  }}
                  className="hidden"
                />
              </label>

              <label className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
                <Camera className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <span>{t.report.takePhotoCamera}</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setPhotoFile(f);
                  }}
                  className="hidden"
                />
              </label>
            </div>

            {photoFile && (
              <PrivacyBlurCanvas
                file={photoFile}
                lang={lang}
                onChangeBlob={(blob, blurred) => {
                  setBlurredBlob(blob);
                  setWasBlurred(blurred);
                }}
              />
            )}
          </div>

          {formError && (
            <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
              {formError}
            </p>
          )}

          {lastCreatedCode && (
            <div
              role="status"
              className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 p-4 space-y-2 text-sm text-emerald-900 dark:text-emerald-200"
            >
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {t.report.reportIdLabel}: <span className="font-mono-num">{lastCreatedCode}</span>
                </span>
              </div>
              <p className="text-xs">{t.report.submittedSuccess}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTab('community')}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
                >
                  {t.report.tabCommunity}
                </button>
                <button
                  type="button"
                  onClick={() => setTab('my_reports')}
                  className="min-h-[36px] px-3 py-1 rounded-lg border border-emerald-600 text-emerald-900 dark:text-emerald-200 text-xs font-semibold"
                >
                  {t.report.tabMyReports}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold"
          >
            {t.report.submitReport}
          </button>
        </form>
      )}

      {/* Demo user switcher bar (visible on community & my_reports tabs) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          <UserCheck className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span>{t.report.switchUserHint}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {demoUsers.map((u) => {
            const active = u.id === activeUserId;
            const displayName = lang === 'hi' ? u.nameHi : lang === 'mr' ? u.nameMr : u.name;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => onSwitchUser(u.id)}
                aria-pressed={active}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-slate-100'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {displayName}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.report.demoUserNote}</p>
      </section>

      {/* Community Verification Feed */}
      {tab !== 'my_reports' && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
            {t.report.feedTitle}
          </h2>
          <div className="space-y-4">
            {sortedReports.map((rep) => renderReportCard(rep, false))}
          </div>
        </section>
      )}

      {/* My Reports & Full Timeline */}
      {tab === 'my_reports' && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
            {t.report.myReportsTitle} — {activeUser.name}
          </h2>
          {myReports.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-600 dark:text-slate-400">
              {t.report.myReportsEmpty}
            </div>
          ) : (
            <div className="space-y-4">
              {myReports.map((rep) => renderReportCard(rep, true))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
