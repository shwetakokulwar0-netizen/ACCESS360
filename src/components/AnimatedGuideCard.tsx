import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language } from '../types';
import { uiSimple } from '../i18n/uiSimple';

export type GuideAnimationKind = 'find' | 'passport' | 'report' | 'ramp';

export interface AnimatedGuideStep {
  caption: Record<Language, string>;
  detail: Record<Language, string>;
}

interface AnimatedGuideCardProps {
  kind: GuideAnimationKind;
  title: string;
  steps: AnimatedGuideStep[];
  lang: Language;
  onTryNow?: () => void;
  tryLabel?: string;
}

const LANG_SPEECH_CODE: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
};

const GuideScene: React.FC<{ kind: GuideAnimationKind; step: number; playing: boolean }> = ({
  kind,
  step,
  playing,
}) => {
  const pulseClass = playing ? 'animate-pulse' : '';

  if (kind === 'find') {
    return (
      <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
        <rect width="360" height="180" fill="#E0F2FE" />
        {/* Stylized map roads */}
        <path d="M0 120 Q120 90 240 130 T360 100" fill="none" stroke="#FFFFFF" strokeWidth="14" />
        <path d="M110 0 L150 180" fill="none" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M250 0 L220 180" fill="none" stroke="#FFFFFF" strokeWidth="10" />

        {/* Step 0: Search bar highlight */}
        <g opacity={step === 0 ? 1 : 0.45}>
          <rect x="44" y="18" width="272" height="32" rx="16" fill="#FFFFFF" stroke={step === 0 ? '#0F766E' : '#94A3B8'} strokeWidth={step === 0 ? 3 : 2} className={step === 0 ? pulseClass : ''} />
          <circle cx="64" cy="34" r="6" fill="none" stroke="#0F766E" strokeWidth="2.5" />
          <line x1="68" y1="38" x2="73" y2="43" stroke="#0F766E" strokeWidth="2.5" />
          <rect x="84" y="30" width="120" height="8" rx="4" fill="#CBD5E1" />
        </g>

        {/* Step 1: Map pins popping */}
        <g opacity={step >= 1 ? 1 : 0.35}>
          <circle cx="132" cy="108" r={step === 1 ? 18 : 13} fill="#0F766E" stroke="#FFFFFF" strokeWidth="3" className={step === 1 ? pulseClass : ''} />
          <text x="132" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">1</text>
          <circle cx="234" cy="96" r="13" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
          <text x="234" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">2</text>
        </g>

        {/* Step 2: Compact card with View button */}
        <g opacity={step === 2 ? 1 : 0.2}>
          <rect x="172" y="116" width="166" height="50" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <rect x="182" y="126" width="32" height="30" rx="6" fill="#99F6E4" />
          <rect x="222" y="128" width="66" height="8" rx="4" fill="#0F172A" />
          <rect x="222" y="142" width="44" height="6" rx="3" fill="#64748B" />
          <rect x="292" y="131" width="36" height="20" rx="6" fill="#0F766E" className={step === 2 ? pulseClass : ''} />
        </g>
      </svg>
    );
  }

  if (kind === 'passport') {
    return (
      <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
        <rect width="360" height="180" fill="#ECFDF5" />
        <rect x="34" y="20" width="292" height="142" rx="16" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />

        {/* Step 0: Checklist rows */}
        <g opacity={step === 0 ? 1 : 0.45}>
          {[52, 80, 108, 136].map((y, idx) => (
            <g key={y}>
              <rect x="52" y={y - 10} width="142" height="18" rx="5" fill="#F8FAFC" />
              <circle cx="64" cy={y - 1} r="6" fill={idx === 2 ? '#D97706' : '#10B981'} className={step === 0 ? pulseClass : ''} />
              <rect x="78" y={y - 5} width="96" height="8" rx="4" fill="#334155" opacity="0.7" />
            </g>
          ))}
        </g>

        {/* Step 1: Score ring */}
        <g opacity={step === 1 ? 1 : 0.4}>
          <circle cx="262" cy="70" r="30" fill="none" stroke="#E2E8F0" strokeWidth="8" />
          <circle cx="262" cy="70" r="30" fill="none" stroke="#0F766E" strokeWidth="8" strokeDasharray="140 60" strokeLinecap="round" className={step === 1 ? pulseClass : ''} />
          <text x="262" y="75" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">80</text>
        </g>

        {/* Step 2: QR badge */}
        <g opacity={step === 2 ? 1 : 0.35}>
          <rect x="234" y="110" width="56" height="42" rx="8" fill="#0F172A" className={step === 2 ? pulseClass : ''} />
          <rect x="242" y="118" width="12" height="12" fill="#FFFFFF" />
          <rect x="270" y="118" width="12" height="12" fill="#FFFFFF" />
          <rect x="242" y="136" width="12" height="8" fill="#FFFFFF" />
          <rect x="258" y="130" width="8" height="14" fill="#2DD4BF" />
        </g>
      </svg>
    );
  }

  if (kind === 'report') {
    return (
      <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
        <rect width="360" height="180" fill="#FEF3C7" />
        {/* Step 0: Camera photo */}
        <g opacity={step === 0 ? 1 : 0.5}>
          <rect x="36" y="28" width="144" height="124" rx="14" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
          <rect x="48" y="42" width="120" height="84" rx="8" fill="#E2E8F0" />
          {/* Simple ramp + person silhouette */}
          <polygon points="56,120 120,120 120,90" fill="#94A3B8" />
          <circle cx="144" cy="70" r="14" fill={step === 1 ? '#CBD5E1' : '#64748B'} />
          {/* Blur box in Step 1 */}
          {step >= 1 && (
            <rect
              x="126"
              y="52"
              width="36"
              height="36"
              rx="6"
              fill="#0F172A"
              fillOpacity="0.65"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="5 3"
              className={step === 1 ? pulseClass : ''}
            />
          )}
        </g>

        {/* Step 2: 3 community Yes votes */}
        <g opacity={step === 2 ? 1 : 0.35}>
          <rect x="202" y="34" width="124" height="112" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="264" y="58" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">3 YES = LIVE</text>
          {[228, 264, 300].map((cx, idx) => (
            <g key={cx}>
              <circle cx={cx} cy="92" r="14" fill={step === 2 ? '#10B981' : '#E2E8F0'} className={step === 2 ? pulseClass : ''} />
              <text x={cx} y="97" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">{idx + 1}</text>
            </g>
          ))}
          <rect x="220" y="120" width="88" height="12" rx="6" fill={step === 2 ? '#0F766E' : '#CBD5E1'} />
        </g>
      </svg>
    );
  }

  // Ramp Check
  const phoneAngle = step === 0 ? 0 : step === 1 ? -14 : -5;
  return (
    <svg viewBox="0 0 360 180" className="w-full h-full" aria-hidden="true">
      <rect width="360" height="180" fill="#EEF2FF" />
      {/* Ground line */}
      <line x1="20" y1="146" x2="340" y2="146" stroke="#334155" strokeWidth="4" strokeLinecap="round" />

      {/* Ramp wedge */}
      <polygon
        points="60,146 300,146 300,98"
        fill={step === 2 ? '#CCFBF1' : '#E0E7FF'}
        stroke={step === 2 ? '#0F766E' : '#4F46E5'}
        strokeWidth="3"
      />

      {/* Safe angle target badge */}
      <g opacity={step >= 1 ? 1 : 0.4}>
        <rect x="24" y="20" width="128" height="44" rx="12" fill="#FFFFFF" stroke={step === 2 ? '#10B981' : '#4F46E5'} strokeWidth="2.5" />
        <text x="88" y="38" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">SAFE TARGET</text>
        <text x="88" y="55" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="800">1:12 (~4.8°)</text>
      </g>

      {/* Phone tilted on ramp */}
      <g
        transform={
          step === 0
            ? 'translate(180 132) rotate(0)'
            : `translate(205 110) rotate(${phoneAngle})`
        }
        className={playing ? 'transition-transform duration-500' : ''}
      >
        <rect x="-34" y="-12" width="68" height="16" rx="5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="-20" y="-8" width="40" height="8" rx="3" fill={step === 2 ? '#34D399' : '#38BDF8'} className={pulseClass} />
      </g>

      {/* Status text */}
      <text x="274" y="42" textAnchor="middle" fill={step === 0 ? '#334155' : step === 1 ? '#4F46E5' : '#0F766E'} fontSize="13" fontWeight="800">
        {step === 0 ? 'ZERO 0.0°' : step === 1 ? 'MEASURE…' : 'ESTIMATE OK'}
      </text>
    </svg>
  );
};

export const AnimatedGuideCard: React.FC<AnimatedGuideCardProps> = ({
  kind,
  title,
  steps,
  lang,
  onTryNow,
  tryLabel,
}) => {
  const s = uiSimple[lang];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false); // strictly NO autoplay
  const [speaking, setSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const toggleReadAloud = () => {
    setSpeechNotice(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice(s.voiceNotSupported);
      return;
    }
    if (speaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const active = steps[step];
    const utter = new SpeechSynthesisUtterance(
      `${title}. ${s.stepOf} ${step + 1}. ${active.caption[lang]}. ${active.detail[lang]}`
    );
    utter.lang = LANG_SPEECH_CODE[lang];
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const current = steps[step];

  return (
    <article className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm flex flex-col">
      {/* SVG animated stage */}
      <div className="aspect-[2/1] w-full bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <GuideScene kind={kind} step={step} playing={playing} />
      </div>

      {/* BIG readable caption strip */}
      <div className="bg-slate-900 text-white px-5 py-3.5 text-center space-y-1">
        <div className="text-[11px] font-mono-num uppercase tracking-wider text-teal-300">
          {s.stepOf} {step + 1} / {steps.length}
        </div>
        <p className="text-base sm:text-lg font-bold leading-snug">
          {current.caption[lang]}
        </p>
      </div>

      {/* Controls & step text */}
      <div className="p-5 space-y-4 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {title}
          </h3>
          {onTryNow && tryLabel && (
            <button
              type="button"
              onClick={onTryNow}
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline min-h-[36px]"
            >
              {tryLabel} →
            </button>
          )}
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {current.detail[lang]}
        </p>

        {/* Playback + Read aloud controls */}
        <div className="flex flex-wrap items-center gap-2 pt-1 mt-auto">
          <button
            type="button"
            onClick={() => {
              if (!playing && step === steps.length - 1) setStep(0);
              setPlaying((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold"
          >
            {playing ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>{s.pauseBtn}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>{s.playBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((v) => Math.max(0, v - 1));
            }}
            disabled={step === 0}
            aria-label={s.prevBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((v) => Math.min(steps.length - 1, v + 1));
            }}
            disabled={step === steps.length - 1}
            aria-label={s.nextBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            aria-label={s.restartBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleReadAloud}
            className={`ml-auto inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold ${
              speaking
                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200'
                : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
            }`}
          >
            {speaking ? (
              <>
                <VolumeX className="w-4 h-4" aria-hidden="true" />
                <span>{s.stopReadingBtn}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>{s.readAloudBtn}</span>
              </>
            )}
          </button>
        </div>

        {speechNotice && (
          <p className="text-xs text-amber-800 dark:text-amber-300">{speechNotice}</p>
        )}

        {/* Step-by-step quick list */}
        <ol className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {steps.map((st, idx) => (
            <li key={idx}>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(idx);
                }}
                className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors flex items-start gap-2 ${
                  idx === step
                    ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="font-mono-num shrink-0">{idx + 1}.</span>
                <span>{st.caption[lang]}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
};
