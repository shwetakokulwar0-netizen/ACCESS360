import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  Siren,
  Vibrate,
} from 'lucide-react';
import { Language, Place } from '../types';
import { translations } from '../i18n/translations';
import { CAMPUS_EDGES, CAMPUS_NODES } from '../data/demoData';
import { findCampusRoute } from '../services/accessService';

interface EmergencyExitViewProps {
  lang: Language;
  places: Place[];
}

export const EmergencyExitView: React.FC<EmergencyExitViewProps> = ({ lang, places }) => {
  const t = translations[lang];
  const [zoneId, setZoneId] = useState('lobby');
  const [highContrastAlert, setHighContrastAlert] = useState(false);
  const [vibrateMsg, setVibrateMsg] = useState<string | null>(null);

  // Strictly exclude lifts AND stairs!
  const exitToEast = useMemo(
    () => findCampusRoute(CAMPUS_NODES, CAMPUS_EDGES, zoneId, 'east_exit', true, places, true),
    [zoneId, places]
  );
  const exitToGate = useMemo(
    () => findCampusRoute(CAMPUS_NODES, CAMPUS_EDGES, zoneId, 'gate1', true, places, true),
    [zoneId, places]
  );

  const bestRoute =
    exitToEast.found && (!exitToGate.found || exitToEast.totalDistanceM <= exitToGate.totalDistanceM)
      ? { label: CAMPUS_NODES.find((n) => n.id === 'east_exit')!.label[lang], route: exitToEast }
      : exitToGate.found
        ? { label: CAMPUS_NODES.find((n) => n.id === 'gate1')!.label[lang], route: exitToGate }
        : null;

  const triggerVibrate = () => {
    if ('vibrate' in navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate([300, 150, 300, 150, 500]);
      setVibrateMsg(t.emergency.vibrating);
    } else {
      setVibrateMsg(t.emergency.vibrateNotSupported);
    }
  };

  return (
    <div
      className={`max-w-3xl mx-auto space-y-6 pb-12 rounded-2xl transition-colors ${
        highContrastAlert ? 'bg-amber-300 text-slate-950 p-5 sm:p-8' : ''
      }`}
    >
      {/* Prominent Demo & Safety First Disclaimer */}
      <div
        role="alert"
        className="rounded-2xl border-2 border-red-700 bg-red-50 dark:bg-red-950/60 p-5 space-y-2 text-red-950 dark:text-red-100"
      >
        <div className="flex items-center gap-2 font-display text-lg font-bold">
          <ShieldAlert className="w-6 h-6 text-red-700 dark:text-red-400 shrink-0" aria-hidden="true" />
          <span>{t.emergency.bannerTitle}</span>
        </div>
        <p className="text-sm font-medium leading-relaxed">{t.emergency.demoDisclaimer}</p>
        <p className="text-sm font-bold flex items-center gap-2 pt-1">
          <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{t.emergency.neverUseLift}</span>
        </p>
      </div>

      {/* Location selector */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.emergency.currentLocationLabel}
          </span>
          <select
            value={zoneId}
            onChange={(e) => setZoneId(e.target.value)}
            className="w-full min-h-[48px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
          >
            {CAMPUS_NODES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label[lang]} {n.floor === 1 ? '(Floor 1)' : ''}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={triggerVibrate}
            className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-sm font-semibold"
          >
            <Vibrate className="w-5 h-5" aria-hidden="true" />
            <span>{t.emergency.vibrateBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => setHighContrastAlert((v) => !v)}
            aria-pressed={highContrastAlert}
            className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold"
          >
            <Siren className="w-5 h-5" aria-hidden="true" />
            <span>
              {highContrastAlert ? t.emergency.stopFlash : t.emergency.flashAlertBtn}
            </span>
          </button>
        </div>
        {vibrateMsg && (
          <p role="status" className="text-xs font-medium text-slate-700 dark:text-slate-300">
            {vibrateMsg}
          </p>
        )}
      </div>

      {/* Nearest Exit or Safe Waiting Point */}
      <section className="rounded-2xl border-2 border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-900 p-6 space-y-4">
        {bestRoute ? (
          <>
            <div className="space-y-1">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {t.emergency.nearestExitTitle} ({t.emergency.stepFreeOnlyNote})
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                {bestRoute.label}
              </div>
              <div className="font-mono-num text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                {bestRoute.route.totalDistanceM} {t.routing.meters}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.emergency.exitStepsTitle}
              </h2>
              <ol className="space-y-2 text-sm">
                {bestRoute.route.nodeIds.map((nid, idx) => {
                  const node = CAMPUS_NODES.find((n) => n.id === nid)!;
                  const edge = bestRoute.route.edges[idx];
                  return (
                    <li key={`${nid}-${idx}`} className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num font-bold">{idx + 1}.</span>
                      <span className="font-semibold">{node.label[lang]}</span>
                      {edge && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{edge.surfaceNote[lang]}</span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </>
        ) : (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-red-700 dark:text-red-400">
              {t.emergency.safeWaitingTitle}
            </div>
            <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              Floor 1 Fire Refuge Landing (Beside Central Staircase)
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {t.emergency.neverUseLift} Wait inside the designated Refuge Area and alert fire marshals / emergency staff immediately.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
