import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Ruler,
  XCircle,
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface RampCheckViewProps {
  lang: Language;
}

const TARGET_DEG = 4.76; // 1:12 ratio ≈ atan(1/12) ≈ 4.76°

export const RampCheckView: React.FC<RampCheckViewProps> = ({ lang }) => {
  const t = translations[lang];
  const [mode, setMode] = useState<'sensor' | 'manual'>('manual');
  const [sensorActive, setSensorActive] = useState(false);
  const [sensorMsg, setSensorMsg] = useState<string | null>(null);
  const [rawBeta, setRawBeta] = useState(0);
  const [zeroOffset, setZeroOffset] = useState<number | null>(null);
  const [simAngle, setSimAngle] = useState(4.2);

  // Manual rise & length
  const [riseCm, setRiseCm] = useState('30');
  const [lengthCm, setLengthCm] = useState('360');

  useEffect(() => {
    if (!sensorActive) return;
    const handler = (e: DeviceOrientationEvent) => {
      if (typeof e.beta === 'number') {
        setRawBeta(e.beta);
      }
    };
    window.addEventListener('deviceorientation', handler);
    return () => window.removeEventListener('deviceorientation', handler);
  }, [sensorActive]);

  const requestSensor = async () => {
    setSensorMsg(null);
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setSensorMsg(t.ramp.sensorUnavailable);
      return;
    }

    const DOE = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    try {
      if (typeof DOE.requestPermission === 'function') {
        const perm = await DOE.requestPermission();
        if (perm !== 'granted') {
          setSensorMsg(t.ramp.sensorUnavailable);
          return;
        }
      }
      setSensorActive(true);
    } catch {
      setSensorMsg(t.ramp.sensorUnavailable);
    }
  };

  const sensorAngle = Math.abs(rawBeta - (zeroOffset ?? 0));
  const activeSensorDeg = sensorActive ? sensorAngle : simAngle;

  const manualRise = Math.max(0, parseFloat(riseCm) || 0);
  const manualLen = Math.max(1, parseFloat(lengthCm) || 1);
  const manualDeg = (Math.atan(manualRise / manualLen) * 180) / Math.PI;

  const angleDeg = mode === 'sensor' ? activeSensorDeg : manualDeg;
  const ratioRun =
    angleDeg > 0.2 ? Math.round((1 / Math.tan((angleDeg * Math.PI) / 180)) * 10) / 10 : null;

  const status =
    angleDeg <= TARGET_DEG + 0.05
      ? 'pass'
      : angleDeg <= 6.0
        ? 'borderline'
        : 'steep';

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t.ramp.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.ramp.subtitle}</p>
        <p className="text-xs text-amber-800 dark:text-amber-300">{t.ramp.httpsNote}</p>
      </div>

      {/* Mode toggle */}
      <div className="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 gap-1" role="group">
        <button
          type="button"
          onClick={() => setMode('manual')}
          aria-pressed={mode === 'manual'}
          className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap ${
            mode === 'manual'
              ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          <Ruler className="w-4 h-4" aria-hidden="true" />
          <span>{t.ramp.manualMode}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('sensor')}
          aria-pressed={mode === 'sensor'}
          className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap ${
            mode === 'sensor'
              ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          <Compass className="w-4 h-4" aria-hidden="true" />
          <span>{t.ramp.sensorMode}</span>
        </button>
      </div>

      {mode === 'manual' ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.ramp.riseLabel}
            </span>
            <input
              type="number"
              min="0"
              step="1"
              value={riseCm}
              onChange={(e) => setRiseCm(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-num text-base text-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.ramp.lengthLabel}
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={lengthCm}
              onChange={(e) => setLengthCm(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono-num text-base text-slate-900 dark:text-slate-100"
            />
          </label>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={requestSensor}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
            >
              {t.ramp.requestPermission}
            </button>
            <button
              type="button"
              onClick={() => setZeroOffset(rawBeta)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium"
            >
              {t.ramp.calibrateFlat}
            </button>
          </div>

          {zeroOffset !== null && (
            <p className="text-xs font-mono-num text-emerald-700 dark:text-emerald-400">
              {t.ramp.calibratedAt}: {zeroOffset.toFixed(1)}°
            </p>
          )}
          {sensorMsg && (
            <p role="status" className="text-xs text-amber-700 dark:text-amber-400">
              {sensorMsg}
            </p>
          )}

          {!sensorActive && (
            <label className="block space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.ramp.simulateAngleLabel}: <strong className="font-mono-num">{simAngle.toFixed(1)}°</strong>
              </span>
              <input
                type="range"
                min={0}
                max={15}
                step={0.1}
                value={simAngle}
                onChange={(e) => setSimAngle(Number(e.target.value))}
                className="w-full accent-teal-700"
              />
            </label>
          )}
        </div>
      )}

      {/* Visual slope gauge & result */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t.ramp.currentAngle} ({t.common.estimateOnly})
            </div>
            <div className="font-mono-num text-4xl font-bold text-slate-900 dark:text-slate-50">
              {angleDeg.toFixed(1)}°
            </div>
          </div>

          <div className="text-right space-y-1">
            <div className="text-xs text-slate-500 dark:text-slate-400">{t.ramp.ratioLabel}</div>
            <div className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-50">
              {ratioRun ? `1 : ${ratioRun}` : 'Flat'}
            </div>
          </div>
        </div>

        {/* SVG slope visualizer */}
        <svg viewBox="0 0 360 120" className="w-full max-w-md h-auto mx-auto" role="img" aria-label={`${angleDeg.toFixed(1)} degrees ramp angle`}>
          {/* Base flat line */}
          <line x1="20" y1="100" x2="340" y2="100" stroke="#94A3B8" strokeWidth="2" />
          {/* 1:12 reference dashed line */}
          <line
            x1="20"
            y1="100"
            x2="330"
            y2={100 - Math.tan((TARGET_DEG * Math.PI) / 180) * 310}
            stroke="#0F766E"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          {/* Actual measured slope line */}
          <line
            x1="20"
            y1="100"
            x2="330"
            y2={Math.max(12, 100 - Math.tan((Math.min(18, angleDeg) * Math.PI) / 180) * 310)}
            stroke={status === 'pass' ? '#15803D' : status === 'borderline' ? '#B45309' : '#B91C1C'}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <text x="22" y="18" fontSize="11" className="fill-slate-600 dark:fill-slate-400">
            Dashed = 1:12 target (4.8°)
          </text>
        </svg>

        <div
          className={`flex items-center gap-2 text-base font-semibold ${
            status === 'pass'
              ? 'text-emerald-800 dark:text-emerald-300'
              : status === 'borderline'
                ? 'text-amber-800 dark:text-amber-300'
                : 'text-red-800 dark:text-red-300'
          }`}
        >
          {status === 'pass' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          ) : status === 'borderline' ? (
            <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          )}
          <span>
            {status === 'pass'
              ? t.ramp.resultPass
              : status === 'borderline'
                ? t.ramp.resultBorderline
                : t.ramp.resultTooSteep}
          </span>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t.ramp.targetStandard} · {t.ramp.disclaimer}
        </p>
      </section>
    </div>
  );
};
