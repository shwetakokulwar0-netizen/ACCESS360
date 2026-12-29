import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Compass,
  Flag,
  HelpCircle,
  Map as MapIcon,
  Play,
  QrCode,
  Route,
  Search,
  ShieldAlert,
  Sparkles,
  Triangle,
  User,
} from 'lucide-react';
import { AccessNeed, BarrierReport, Language, Place } from '../types';
import { HERO_IMAGE } from '../data/demoData';
import { translations } from '../i18n/translations';
import { uiSimple } from '../i18n/uiSimple';
import { isPlaceAudited } from '../services/accessService';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { LeafletMap } from './LeafletMap';

interface LandingViewProps {
  lang: Language;
  userName: string;
  places: Place[];
  needs: AccessNeed[];
  reports: BarrierReport[];
  onExplore: () => void;
  onOpenMap: () => void;
  onOpenPassport: (placeId: string) => void;
  onCheckJourney: () => void;
  onReport: () => void;
  onHelp: () => void;
  onStartDemo: () => void;
  onOpenRamp: () => void;
  onOpenEmergency: () => void;
  onOpenQr: () => void;
  onOpenProfile: () => void;
  onOpenWelcome: () => void;
  onOpenSearch: () => void;
  onOpenImpact: () => void;
}

function getGreeting(lang: Language, name: string): string {
  const hr = new Date().getHours();
  const first = name.split(' ')[0] || '';
  if (lang === 'hi') {
    return hr < 12 ? `सुप्रभात, ${first}` : hr < 17 ? `नमस्ते, ${first}` : `शुभ संध्या, ${first}`;
  }
  if (lang === 'mr') {
    return hr < 12 ? `सुप्रभात, ${first}` : hr < 17 ? `नमस्कार, ${first}` : `शुभ संध्याकाळ, ${first}`;
  }
  return hr < 12 ? `Good morning, ${first}` : hr < 17 ? `Good afternoon, ${first}` : `Good evening, ${first}`;
}

export const LandingView: React.FC<LandingViewProps> = ({
  lang,
  userName,
  places,
  needs,
  reports,
  onExplore,
  onOpenMap,
  onOpenPassport,
  onCheckJourney,
  onReport,
  onHelp,
  onStartDemo,
  onOpenRamp,
  onOpenEmergency,
  onOpenQr,
  onOpenProfile,
  onOpenWelcome,
  onOpenSearch,
  onOpenImpact,
}) => {
  const t = translations[lang];
  const s = uiSimple[lang];

  const realCount = places.filter((p) => !p.isDemoPlace).length;
  const auditedCount = places.filter((p) => !p.isDemoPlace && isPlaceAudited(p)).length;
  const verifiedCount = reports.filter((r) => r.status === 'verified' || r.status === 'sent').length;
  const resolvedCount = reports.filter((r) => r.status === 'fixed').length;

  const searchPrompt =
    lang === 'hi'
      ? 'आप कहाँ जा रहे हैं? स्थान, रिपोर्ट या सुविधा खोजें…'
      : lang === 'mr'
        ? 'तुम्ही कुठे जात आहात? ठिकाण, तक्रार किंवा सुविधा शोधा…'
        : 'Where are you going? Search places, reports or features…';

  const impactLabel =
    lang === 'hi' ? 'प्रभाव देखें' : lang === 'mr' ? 'प्रभाव पहा' : 'Impact Dashboard';

  const mainActions = [
    {
      id: 'find',
      title: s.bigFindTitle,
      desc: s.bigFindDesc,
      icon: Compass,
      onClick: onExplore,
      bg: 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950',
      border: 'border-slate-200 dark:border-slate-800 hover:border-teal-600 dark:hover:border-teal-400',
    },
    {
      id: 'check',
      title: s.bigCheckTitle,
      desc: s.bigCheckDesc,
      icon: Route,
      onClick: onCheckJourney,
      bg: 'bg-sky-700 dark:bg-sky-500 text-white dark:text-slate-950',
      border: 'border-slate-200 dark:border-slate-800 hover:border-sky-600 dark:hover:border-sky-400',
    },
    {
      id: 'report',
      title: s.bigReportTitle,
      desc: s.bigReportDesc,
      icon: Flag,
      onClick: onReport,
      bg: 'bg-amber-600 dark:bg-amber-500 text-white dark:text-slate-950',
      border: 'border-slate-200 dark:border-slate-800 hover:border-amber-600 dark:hover:border-amber-400',
    },
    {
      id: 'help',
      title: s.bigHelpTitle,
      desc: s.bigHelpDesc,
      icon: HelpCircle,
      onClick: onHelp,
      bg: 'bg-indigo-700 dark:bg-indigo-500 text-white dark:text-slate-950',
      border: 'border-slate-200 dark:border-slate-800 hover:border-indigo-600 dark:hover:border-indigo-400',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10 pt-1">
      {/* Editorial Split Hero */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-5">
            <div className="text-xs font-medium text-teal-800 dark:text-teal-300">
              <span>{getGreeting(lang, userName)}</span>
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span>{s.homeBadge}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12] text-balance">
                {s.homeTitle}
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {s.homeSubtitle}
              </p>
            </div>

            {/* Instant Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full flex items-center gap-3 min-h-[52px] px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-teal-600 dark:hover:border-teal-400 text-left text-sm text-slate-500 dark:text-slate-400 transition-colors"
            >
              <Search className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <span className="truncate">{searchPrompt}</span>
            </button>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <span>{s.bigFindTitle}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onStartDemo}
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Play className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <span>{t.landing.ctaStartDemo}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[360px] bg-slate-100 dark:bg-slate-800">
            <img
              src={HERO_IMAGE}
              alt={
                lang === 'hi'
                  ? 'रैंप और स्पर्श मार्ग वाले सुगम सार्वजनिक परिसर का चित्रण'
                  : lang === 'mr'
                    ? 'रॅम्प आणि स्पर्श मार्ग असलेल्या सुलभ सार्वजनिक परिसराचे चित्र'
                    : 'Conceptual illustration of an accessible sunlit Indian civic plaza with gentle ramp, tactile paving, benches, and diverse visitors'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/65 to-transparent pointer-events-none" />
            <span className="absolute bottom-3 right-3 text-[11px] font-medium text-white/95 drop-shadow">
              {s.illustrationLabel}
            </span>
          </div>
        </div>
      </section>

      {/* 4 Signature Action Cards */}
      <section
        aria-label="Main actions"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {mainActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              onClick={action.onClick}
              className={`group flex flex-col justify-between gap-4 text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border ${action.border} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md min-h-[160px] w-full`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${action.bg}`}
              >
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
                  {action.title}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 leading-snug">
                  {action.desc}
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Interactive Nanded Map right on Home */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'नांदेड़ सुगम्यता मानचित्र'
                  : lang === 'mr'
                    ? 'नांदेड सुलभता नकाशा'
                    : 'Nanded Accessibility Map'}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {lang === 'hi'
                ? 'किसी भी पिन पर टैप करके पासपोर्ट देखें या OpenStreetMap में खोलें।'
                : lang === 'mr'
                  ? 'कोणत्याही पिनवर टॅप करून पासपोर्ट पहा किंवा OpenStreetMap वर उघडा.'
                  : 'Tap any pin to preview its Accessibility Passport or open it in OpenStreetMap.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenMap}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold whitespace-nowrap"
          >
            <MapIcon className="w-4 h-4" aria-hidden="true" />
            <span>
              {lang === 'hi' ? 'पूरा मैप खोलें' : lang === 'mr' ? 'पूर्ण नकाशा उघडा' : 'Open full map'}
            </span>
          </button>
        </div>

        <LeafletMap
          places={places}
          needs={needs}
          lang={lang}
          onSelectPlace={onOpenPassport}
          heightClass="h-[340px] sm:h-[400px]"
          showLegend
        />
      </section>

      {/* Live Impact Strip */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1 min-w-[240px]">
          <div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-teal-800 dark:text-teal-400">
              <AnimatedCounter value={realCount} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {lang === 'hi' ? 'नांदेड़ स्थान' : lang === 'mr' ? 'नांदेड ठिकाणे' : 'Nanded places'}
            </div>
          </div>
          <div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-sky-800 dark:text-sky-400">
              <AnimatedCounter value={auditedCount} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {lang === 'hi' ? 'ऑडिट हुए' : lang === 'mr' ? 'ऑडिट झाले' : 'Audited'}
            </div>
          </div>
          <div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-amber-700 dark:text-amber-400">
              <AnimatedCounter value={verifiedCount} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {lang === 'hi' ? 'सत्यापित (डेमो)' : lang === 'mr' ? 'पडताळले (डेमो)' : 'Verified (demo)'}
            </div>
          </div>
          <div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-emerald-800 dark:text-emerald-400">
              <AnimatedCounter value={resolvedCount} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {lang === 'hi' ? 'ठीक हुए (डेमो)' : lang === 'mr' ? 'दुरुस्त (डेमो)' : 'Resolved (demo)'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenImpact}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
        >
          <BarChart3 className="w-4 h-4" aria-hidden="true" />
          <span>{impactLabel}</span>
        </button>
      </section>

      {/* Secondary Quick Tools */}
      <section className="space-y-3 pt-1">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {s.quickToolsLabel}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <QrCode className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <span>{t.nav.qrScan}</span>
          </button>
          <button
            type="button"
            onClick={onOpenRamp}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Triangle className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <span>{t.nav.rampCheck}</span>
          </button>
          <button
            type="button"
            onClick={onOpenEmergency}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-950/70 transition-colors"
          >
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>{t.nav.emergency}</span>
          </button>
          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <User className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <span>{t.nav.profile}</span>
          </button>
          <button
            type="button"
            onClick={onOpenWelcome}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>{s.welcomeReplay}</span>
          </button>
        </div>
      </section>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
        {t.landing.disclaimer}
      </p>
    </div>
  );
};
