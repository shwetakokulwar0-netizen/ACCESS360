import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Camera, CheckCircle2, MessageSquare, Send } from 'lucide-react';
import {
  AccessNeed,
  BarrierReport,
  FacilityKey,
  FacilityStatus,
  Language,
  Place,
  ReportStatus,
} from '../types';
import { translations } from '../i18n/translations';
import { ALL_FACILITY_KEYS } from '../data/demoData';
import { daysSince, placeNeedsRecheck } from '../services/accessService';
import { saveMediaBlob } from '../services/idbService';
import { LeafletMap } from './LeafletMap';
import { IdbImage } from './IdbMedia';

interface ManagerViewProps {
  lang: Language;
  places: Place[];
  reports: BarrierReport[];
  needs: AccessNeed[];
  managerName: string;
  onReply: (reportId: string, text: string) => void;
  onChangeReportStatus: (reportId: string, status: ReportStatus) => void;
  onUploadAfterPhoto: (reportId: string, idbKey: string) => void;
  onUpdateFacility: (placeId: string, key: FacilityKey, status: FacilityStatus) => void;
  onOpenPassport: (placeId: string) => void;
}

type ManagerTab = 'overview' | 'reports' | 'facilities' | 'analytics';

export const ManagerView: React.FC<ManagerViewProps> = ({
  lang,
  places,
  reports,
  needs,
  managerName,
  onReply,
  onChangeReportStatus,
  onUploadAfterPhoto,
  onUpdateFacility,
  onOpenPassport,
}) => {
  const t = translations[lang];
  const [tab, setTab] = useState<ManagerTab>('reports');
  const [selectedPlaceId, setSelectedPlaceId] = useState(places[1]?.id || places[0].id);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [rangeDays, setRangeDays] = useState<7 | 30 | 90>(30);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const openVerifiedCount = reports.filter(
    (r) => r.status === 'verified' || r.status === 'sent'
  ).length;
  const fixedCount = reports.filter((r) => r.status === 'fixed').length;
  const recheckCount = places.filter(placeNeedsRecheck).length;

  const filteredReports = useMemo(
    () => reports.filter((r) => daysSince(r.createdAt) <= rangeDays),
    [reports, rangeDays]
  );

  const heatCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredReports.forEach((r) => {
      counts[r.placeId] = (counts[r.placeId] || 0) + 1;
    });
    return counts;
  }, [filteredReports]);

  const categoryChartData = useMemo(() => {
    const map: Record<string, number> = {};
    filteredReports.forEach((r) => {
      const label = t.barrierCategories[r.category];
      map[label] = (map[label] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [filteredReports, t.barrierCategories]);

  const timeChartData = useMemo(() => {
    const buckets = rangeDays === 7 ? 7 : rangeDays === 30 ? 6 : 6;
    const step = rangeDays / buckets;
    const res: Array<{ window: string; reports: number }> = [];
    for (let i = buckets - 1; i >= 0; i--) {
      const maxAge = Math.round((i + 1) * step);
      const minAge = Math.round(i * step);
      const count = reports.filter((r) => {
        const d = daysSince(r.createdAt);
        return d >= minAge && d < maxAge + (i === 0 ? 1 : 0);
      }).length;
      res.push({
        window: i === 0 ? `${t.common.today}` : `-${maxAge}d`,
        reports: count,
      });
    }
    return res;
  }, [reports, rangeDays, t.common.today]);

  const activePlace = places.find((p) => p.id === selectedPlaceId) || places[0];

  const handleAfterPhoto = async (reportId: string, file: File) => {
    const key = `report-after-${reportId}-${Date.now()}`;
    await saveMediaBlob(key, file);
    onUploadAfterPhoto(reportId, key);
    showToast(t.report.afterPhoto);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t.manager.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.manager.subtitle}</p>
      </div>

      {toast && (
        <div
          role="status"
          className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm font-medium text-emerald-900 dark:text-emerald-200 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: t.manager.totalReports, value: reports.length },
          { label: t.manager.openVerified, value: openVerifiedCount },
          { label: t.manager.fixedCount, value: fixedCount },
          { label: t.manager.recheckNeeded, value: recheckCount },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-1"
          >
            <div className="text-xs text-slate-600 dark:text-slate-400">{kpi.label}</div>
            <div className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-50">
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 gap-1" role="tablist">
        {([
          { id: 'reports', label: t.manager.reportsTab },
          { id: 'facilities', label: t.manager.facilitiesTab },
          { id: 'analytics', label: t.manager.analyticsTab },
        ] as Array<{ id: ManagerTab; label: string }>).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              tab === item.id
                ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Reports Queue */}
      {tab === 'reports' && (
        <div className="space-y-4">
          {reports.map((rep) => {
            const place = places.find((p) => p.id === rep.placeId);
            const draft = replyDrafts[rep.id] || '';
            return (
              <article
                key={rep.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {rep.code ? `${rep.code} · ` : ''}
                      {place?.name[lang]} · {t.severities[rep.severity]} · {rep.createdAt}
                      {rep.isDemo ? ` · ${t.demoBadge}` : ''}
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {t.barrierCategories[rep.category]}
                    </h2>
                  </div>
                  <select
                    aria-label={t.manager.changeStatus}
                    value={rep.status}
                    onChange={(e) => {
                      onChangeReportStatus(rep.id, e.target.value as ReportStatus);
                      showToast(t.manager.liveUpdatedToast);
                    }}
                    className="min-h-[38px] px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-teal-800 dark:text-teal-300"
                  >
                    {(['reported', 'verified', 'sent', 'fixed'] as ReportStatus[]).map((st) => (
                      <option key={st} value={st}>
                        {t.reportStatuses[st]}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300">{rep.description}</p>

                {rep.afterPhotoIdbKey && (
                  <IdbImage
                    idbKey={rep.afterPhotoIdbKey}
                    alt={t.report.afterPhoto}
                    className="w-48 h-32 object-cover rounded-xl border border-emerald-300 dark:border-emerald-800"
                  />
                )}

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      onChangeReportStatus(rep.id, 'sent');
                      showToast(t.manager.liveUpdatedToast);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.manager.markSent}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onChangeReportStatus(rep.id, 'fixed');
                      showToast(t.manager.liveUpdatedToast);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.manager.markFixed}</span>
                  </button>

                  <label className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.manager.uploadAfterPhoto}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleAfterPhoto(rep.id, f);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [rep.id]: e.target.value }))
                    }
                    placeholder={t.manager.replyPlaceholder}
                    aria-label={t.manager.replyPlaceholder}
                    className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!draft.trim()) return;
                      onReply(rep.id, `${draft.trim()}`);
                      setReplyDrafts((prev) => ({ ...prev, [rep.id]: '' }));
                      showToast(`${managerName}: ${t.manager.sendReply}`);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>{t.manager.sendReply}</span>
                  </button>
                </div>

                {rep.replies.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {rep.replies.map((reply, i) => (
                      <div key={i} className="text-xs bg-slate-50 dark:bg-slate-800/70 rounded-lg p-2.5">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{reply.authorName}:</span>{' '}
                        <span className="text-slate-700 dark:text-slate-300">{reply.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Update Facilities Live */}
      {tab === 'facilities' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              {t.manager.updateFacilitiesTitle}
            </h2>
            <select
              value={selectedPlaceId}
              onChange={(e) => setSelectedPlaceId(e.target.value)}
              aria-label={t.manager.selectPlace}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            >
              {places.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {ALL_FACILITY_KEYS.map((key) => {
              const rec = activePlace.facilities[key];
              return (
                <div
                  key={key}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t.facilities[key]}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                      {rec.lastVerified
                        ? `${t.common.lastVerified}: ${rec.lastVerified}`
                        : t.explore.scoreInsufficient}
                    </div>
                  </div>

                  <div className="inline-flex rounded-lg p-1 bg-slate-100 dark:bg-slate-800 gap-1">
                    {(['available', 'unavailable', 'unknown'] as FacilityStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          onUpdateFacility(activePlace.id, key, st);
                          showToast(t.manager.liveUpdatedToast);
                        }}
                        aria-pressed={rec.status === st}
                        className={`min-h-[36px] px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                          rec.status === st
                            ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {t.statuses[st]}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Heatmap & Analytics */}
      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              {t.manager.heatmapTitle}
            </h2>
            <div className="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 gap-1">
              {([7, 30, 90] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setRangeDays(d)}
                  aria-pressed={rangeDays === d}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                    rangeDays === d
                      ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {d === 7 ? t.manager.range7 : d === 30 ? t.manager.range30 : t.manager.range90}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">{t.manager.heatmapDesc}</p>

          <LeafletMap
            places={places}
            needs={needs}
            lang={lang}
            heatCounts={heatCounts}
            onSelectPlace={onOpenPassport}
            heightClass="h-[360px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.manager.reportsOverTime}
              </h3>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timeChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
                    <XAxis dataKey="window" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="reports" fill="#0f766e" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.manager.byCategory}
              </h3>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryChartData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
                    <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
                    <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#0d9488" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
