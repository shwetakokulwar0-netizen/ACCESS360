import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { FacilityKey, FacilityStatus, Language, Place } from '../types';
import { translations } from '../i18n/translations';
import { CAMPUS_EDGES, CAMPUS_NODES } from '../data/demoData';
import { findCampusRoute } from '../services/accessService';

interface CampusRouteViewProps {
  lang: Language;
  places: Place[];
  onToggleCollegeLift: (placeId: string, key: FacilityKey, status: FacilityStatus) => void;
}

export const CampusRouteView: React.FC<CampusRouteViewProps> = ({
  lang,
  places,
  onToggleCollegeLift,
}) => {
  const t = translations[lang];
  const [fromId, setFromId] = useState('gate1');
  const [toId, setToId] = useState('accounts_f1');
  const [stepFreeOnly, setStepFreeOnly] = useState(true);

  const college = places.find((p) => p.id === 'place-demo-campus');
  const liftStatus = college?.facilities.lift.status || 'available';

  const route = useMemo(
    () =>
      findCampusRoute(
        CAMPUS_NODES,
        CAMPUS_EDGES,
        fromId,
        toId,
        stepFreeOnly,
        places
      ),
    [fromId, toId, stepFreeOnly, places]
  );

  const edgeSet = new Set(route.edges.map((e) => e.id));

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t.routing.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.routing.subtitle}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.routing.demoCampusNote}</p>
      </div>

      {/* Live lift status banner & quick test toggle */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm flex items-center gap-2">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {t.routing.liftStatusLabel}:
          </span>
          <span
            className={`font-semibold inline-flex items-center gap-1 ${
              liftStatus === 'available'
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-red-700 dark:text-red-400'
            }`}
          >
            {liftStatus === 'available' ? (
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <XCircle className="w-4 h-4" aria-hidden="true" />
            )}
            {t.statuses[liftStatus]}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            onToggleCollegeLift(
              'place-demo-campus',
              'lift',
              liftStatus === 'available' ? 'unavailable' : 'available'
            )
          }
          className="min-h-[40px] px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {liftStatus === 'available'
            ? t.routing.simulateBreakLift
            : t.routing.simulateFixLift}
        </button>
      </div>

      {liftStatus !== 'available' && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 p-4 flex items-center gap-3 text-sm text-red-900 dark:text-red-200"
        >
          <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{t.routing.liftBrokenAlert}</span>
        </div>
      )}

      {/* Controls */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1 block">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.routing.fromLabel}
            </span>
            <select
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            >
              {CAMPUS_NODES.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label[lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 block">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.routing.toLabel}
            </span>
            <select
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            >
              {CAMPUS_NODES.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label[lang]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer min-h-[40px]">
          <input
            type="checkbox"
            checked={stepFreeOnly}
            onChange={(e) => setStepFreeOnly(e.target.checked)}
            className="w-4 h-4 accent-teal-700"
          />
          <span>{t.routing.stepFreeToggle}</span>
        </label>
      </div>

      {/* Interactive SVG Campus Map */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto">
        <svg
          viewBox="0 0 760 390"
          className="w-full min-w-[600px] h-auto"
          role="img"
          aria-label={t.routing.title}
        >
          <rect width="760" height="390" rx="16" className="fill-slate-50 dark:fill-slate-950" />

          {/* Edges */}
          {CAMPUS_EDGES.map((edge) => {
            const a = CAMPUS_NODES.find((n) => n.id === edge.from)!;
            const b = CAMPUS_NODES.find((n) => n.id === edge.to)!;
            const isSelected = edgeSet.has(edge.id);
            const isLiftBroken = edge.isLift && liftStatus !== 'available';

            // Slight curve separation for parallel lift/stairs between lobby and accounts_f1
            const offset = edge.isLift ? -18 : edge.hasStairs && edge.from === 'lobby' ? 18 : 0;
            const mx = (a.x + b.x) / 2 + offset;
            const my = (a.y + b.y) / 2 + offset;
            const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;

            const stroke = isLiftBroken
              ? '#DC2626'
              : isSelected
                ? '#0F766E'
                : edge.hasStairs
                  ? '#94A3B8'
                  : '#CBD5E1';

            return (
              <g key={edge.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={isSelected ? 6 : 3}
                  strokeDasharray={edge.hasStairs || isLiftBroken ? '7 6' : undefined}
                  strokeLinecap="round"
                />
                <text
                  x={mx}
                  y={my - 6}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={isSelected ? '700' : '500'}
                  className="fill-slate-700 dark:fill-slate-300"
                >
                  {edge.isLift
                    ? `Lift${isLiftBroken ? ' ✕' : ''}`
                    : edge.hasStairs
                      ? 'Stairs'
                      : `${edge.distanceM}m`}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {CAMPUS_NODES.map((node) => {
            const isStart = node.id === fromId;
            const isEnd = node.id === toId;
            const inRoute = route.nodeIds.includes(node.id);
            const fill = isStart
              ? '#0F766E'
              : isEnd
                ? '#0F172A'
                : node.type === 'exit'
                  ? '#15803D'
                  : inRoute
                    ? '#14B8A6'
                    : '#FFFFFF';
            const stroke = isStart || isEnd || inRoute ? '#0F766E' : '#64748B';
            return (
              <g
                key={node.id}
                onClick={() => setToId(node.id)}
                style={{ cursor: 'pointer' }}
              >
                <circle cx={node.x} cy={node.y} r="13" fill={fill} stroke={stroke} strokeWidth="3" />
                <text
                  x={node.x}
                  y={node.y + 29}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={isStart || isEnd ? '700' : '500'}
                  className="fill-slate-900 dark:fill-slate-100"
                >
                  {node.label[lang]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Route Result */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        {!route.found ? (
          <div className="space-y-2 text-red-800 dark:text-red-300">
            <div className="flex items-center gap-2 font-display text-lg font-bold">
              <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.routing.noAccessibleRoute}</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {t.routing.noAccessibleRouteHint}
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {route.usedStairs ? (
                  <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                )}
                <span>
                  {route.usedStairs
                    ? t.routing.standardRouteFound
                    : t.routing.accessibleRouteFound}
                </span>
              </div>
              <span className="font-mono-num text-sm font-semibold text-teal-800 dark:text-teal-300">
                {t.routing.totalDistance}: {route.totalDistanceM} {t.routing.meters}
              </span>
            </div>

            <ol className="space-y-2 text-sm">
              {route.nodeIds.map((nid, idx) => {
                const node = CAMPUS_NODES.find((n) => n.id === nid)!;
                const edge = route.edges[idx];
                return (
                  <li key={`${nid}-${idx}`} className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-num text-xs text-slate-500">0{idx + 1}.</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {node.label[lang]}
                    </span>
                    {edge && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {edge.surfaceNote[lang]} ({edge.distanceM}m)
                          {edge.hasStairs ? ` · ${t.routing.stairsBadge}` : ''}
                        </span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </section>
    </div>
  );
};
