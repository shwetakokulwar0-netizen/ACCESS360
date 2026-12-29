import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Flag,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BarrierReport, DemoUser, Language, Place } from '../types';
import { translations } from '../i18n/translations';
import { isPlaceAudited, daysSince } from '../services/accessService';
import { AnimatedCounter } from './ui/AnimatedCounter';

interface ImpactDashboardViewProps {
  lang: Language;
  places: Place[];
  reports: BarrierReport[];
  demoUsers: DemoUser[];
  onBack: () => void;
  onOpenExplore: () => void;
}

const LABELS = {
  en: {
    title: 'Impact Dashboard',
    subtitle: 'Live totals calculated from app data. Demo Campus figures are labelled as demo data.',
    demoUsers: 'Demo contributors',
    placesListed: 'Nanded places listed',
    auditedPlaces: 'Places audited',
    totalReports: 'Barrier reports',
    verifiedReports: 'Community verified',
    resolvedReports: 'Resolved',
    avgResolution: 'Avg resolution',
    days: 'days',
    byStatus: 'Reports by status',
    byPlaceCategory: 'Places by category',
    storyHeading: 'How this helps Nanded',
    storyBody:
      'Every honest "Not yet audited" entry shows where real fieldwork is needed next. Verified reports update passports immediately, helping wheelchair users, blind visitors, deaf visitors, elderly residents, and caregivers plan safely before leaving home.',
    exploreBtn: 'Explore places',
  },
  hi: {
    title: 'प्रभाव डैशबोर्ड',
    subtitle: 'ऐप डेटा से लाइव गणना। डेमो कैंपस आँकड़े डेमो डेटा के रूप में चिह्नित हैं।',
    demoUsers: 'डेमो योगदानकर्ता',
    placesListed: 'नांदेड़ स्थान सूचीबद्ध',
    auditedPlaces: 'ऑडिट किए गए स्थान',
    totalReports: 'बाधा रिपोर्ट',
    verifiedReports: 'समुदाय सत्यापित',
    resolvedReports: 'समाधान हो चुके',
    avgResolution: 'औसत समाधान समय',
    days: 'दिन',
    byStatus: 'स्थिति के अनुसार रिपोर्ट',
    byPlaceCategory: 'श्रेणी के अनुसार स्थान',
    storyHeading: 'यह नांदेड़ की मदद कैसे करता है',
    storyBody:
      'हर "अभी ऑडिट नहीं हुआ" स्थान बताता है कि कहाँ वास्तविक फ़ील्ड ऑडिट की ज़रूरत है। सत्यापित रिपोर्ट पासपोर्ट को तुरंत अपडेट करती हैं ताकि लोग निकलने से पहले सही योजना बना सकें।',
    exploreBtn: 'स्थान देखें',
  },
  mr: {
    title: 'प्रभाव डॅशबोर्ड',
    subtitle: 'ॲप डेटामधून थेट आकडेवारी. डेमो कॅम्पसचे आकडे डेमो म्हणून दर्शवले आहेत.',
    demoUsers: 'डेमो योगदानकर्ते',
    placesListed: 'नांदेड ठिकाणे नोंदवली',
    auditedPlaces: 'ऑडिट केलेली ठिकाणे',
    totalReports: 'अडथळा तक्रारी',
    verifiedReports: 'समुदायाने पडताळलेल्या',
    resolvedReports: 'निराकरण झालेले',
    avgResolution: 'सरासरी निराकरण वेळ',
    days: 'दिवस',
    byStatus: 'स्थितीनुसार तक्रारी',
    byPlaceCategory: 'प्रकारानुसार ठिकाणे',
    storyHeading: 'यामुळे नांदेडला कशी मदत होते',
    storyBody:
      'प्रत्येक "अद्याप ऑडिट नाही" ठिकाण प्रत्यक्ष सर्वेक्षण कुठे आवश्यक आहे हे दाखवते. पडताळलेल्या तक्रारी पासपोर्ट लगेच अपडेट करतात.',
    exploreBtn: 'ठिकाणे पहा',
  },
};

const PIE_COLORS = ['#64748B', '#D97706', '#0284C7', '#10B981'];

export const ImpactDashboardView: React.FC<ImpactDashboardViewProps> = ({
  lang,
  places,
  reports,
  demoUsers,
  onBack,
  onOpenExplore,
}) => {
  const t = translations[lang];
  const l = LABELS[lang];

  const realPlaces = places.filter((p) => !p.isDemoPlace);
  const auditedRealPlaces = realPlaces.filter(isPlaceAudited).length;
  const verifiedCount = reports.filter(
    (r) => r.status === 'verified' || r.status === 'sent' || r.status === 'fixed'
  ).length;
  const resolvedCount = reports.filter((r) => r.status === 'fixed').length;

  const avgDays = useMemo(() => {
    const fixed = reports.filter((r) => r.status === 'fixed' && r.fixedAt);
    if (fixed.length === 0) return 0;
    const total = fixed.reduce((acc, r) => {
      const start = daysSince(r.createdAt);
      const end = daysSince(r.fixedAt || r.createdAt);
      return acc + Math.max(1, start - end);
    }, 0);
    return Math.round(total / fixed.length);
  }, [reports]);

  const statusData = useMemo(
    () => [
      {
        name: t.reportStatuses.reported,
        value: reports.filter((r) => r.status === 'reported').length,
      },
      {
        name: t.reportStatuses.verified,
        value: reports.filter((r) => r.status === 'verified').length,
      },
      {
        name: t.reportStatuses.sent,
        value: reports.filter((r) => r.status === 'sent').length,
      },
      {
        name: t.reportStatuses.fixed,
        value: reports.filter((r) => r.status === 'fixed').length,
      },
    ],
    [reports, t.reportStatuses]
  );

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    realPlaces.forEach((p) => {
      const label = t.categories[p.category];
      map[label] = (map[label] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [realPlaces, t.categories]);

  const kpis = [
    { label: l.demoUsers, value: demoUsers.length, icon: Users, color: 'text-indigo-700 dark:text-indigo-400' },
    { label: l.placesListed, value: realPlaces.length, icon: MapPin, color: 'text-teal-700 dark:text-teal-400' },
    { label: l.auditedPlaces, value: auditedRealPlaces, icon: ClipboardCheck, color: 'text-sky-700 dark:text-sky-400' },
    { label: l.totalReports, value: reports.length, icon: Flag, color: 'text-amber-700 dark:text-amber-400' },
    { label: l.verifiedReports, value: verifiedCount, icon: ShieldCheck, color: 'text-cyan-700 dark:text-cyan-400' },
    { label: l.resolvedReports, value: resolvedCount, icon: CheckCircle2, color: 'text-emerald-700 dark:text-emerald-400' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[42px] px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.common.back}</span>
        </button>

        <span className="text-xs font-semibold text-teal-800 dark:text-teal-300">
          {t.demoBadge}
        </span>
      </div>

      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
          {l.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{l.subtitle}</p>
      </div>

      {/* Animated KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2 shadow-sm"
            >
              <Icon className={`w-6 h-6 ${kpi.color}`} aria-hidden="true" />
              <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
                <AnimatedCounter value={kpi.value} />
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {kpi.label}
              </div>
            </div>
          );
        })}
      </div>

      {avgDays > 0 && (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/35 px-5 py-3 text-sm text-emerald-900 dark:text-emerald-200 font-medium">
          {l.avgResolution}: <AnimatedCounter value={avgDays} suffix={` ${l.days}`} /> (Demo Campus)
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {l.byStatus}
          </h2>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={82}
                  label
                >
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {l.byPlaceCategory}
          </h2>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Story callout */}
      <div className="rounded-3xl bg-gradient-to-br from-teal-700 to-sky-700 dark:from-teal-800 dark:to-sky-900 text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-xl font-bold">{l.storyHeading}</h2>
          <p className="text-sm text-white/90 leading-relaxed">{l.storyBody}</p>
        </div>
        <button
          type="button"
          onClick={onOpenExplore}
          className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-white text-teal-900 font-bold text-sm hover:bg-teal-50 whitespace-nowrap"
        >
          {l.exploreBtn}
        </button>
      </div>
    </div>
  );
};
