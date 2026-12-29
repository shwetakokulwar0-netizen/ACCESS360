import React from 'react';
import { Bookmark, Check, Download, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  AccessNeed,
  BarrierReport,
  DemoUser,
  Language,
  Place,
  TextSize,
  ThemeMode,
  UserProfile,
  UserRole,
} from '../types';
import { translations } from '../i18n/translations';
import { computePersonalizedScore } from '../services/accessService';

interface ProfileViewProps {
  profile: UserProfile;
  demoUsers: DemoUser[];
  places: Place[];
  reports: BarrierReport[];
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onSwitchDemoUser: (userId: string) => void;
  onOpenPassport: (placeId: string) => void;
  onOpenManager?: () => void;
  onResetDemo: () => void;
}

const NEED_LIST: AccessNeed[] = ['wheelchair', 'visual', 'hearing', 'elderly', 'caregiver'];

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  demoUsers,
  places,
  reports,
  onUpdateProfile,
  onSwitchDemoUser,
  onOpenPassport,
  onOpenManager,
  onResetDemo,
}) => {
  const lang = profile.language;
  const t = translations[lang];

  const toggleNeed = (need: AccessNeed) => {
    const next = profile.needs.includes(need)
      ? profile.needs.filter((n) => n !== need)
      : [...profile.needs, need];
    onUpdateProfile({ needs: next });
  };

  const savedPlaces = places.filter((p) => profile.savedPlaceIds.includes(p.id));
  const myReports = reports.filter((r) => r.reporterId === profile.activeUserId);
  const myVotes = reports.filter((r) => r.votes[profile.activeUserId] !== undefined);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t.profile.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.profile.subtitle}</p>
      </div>

      {/* Active Demo User Switcher (Local Demo Auth) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>{t.profile.activeDemoUser}</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.report.demoUserNote}
              {' · '}
              {lang === 'hi'
                ? 'लोकल डेमो सत्र (ब्राउज़र में सहेजा गया; बाहरी Firebase/बैकएंड लॉगिन जुड़ा नहीं है)'
                : lang === 'mr'
                ? 'लोकल डेमो सत्र (ब्राउझरमध्ये जतन; बाह्य Firebase/बॅकएंड लॉगिन जोडलेले नाही)'
                : 'Local demo session stored in this browser (no backend/Firebase auth connected).'}
            </p>
          </div>
          <span className="text-xs font-medium text-teal-800 dark:text-teal-300">
            {profile.role === 'manager' ? t.onboarding.roleManagerTitle : t.onboarding.roleUserTitle}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {demoUsers.map((u) => {
            const active = profile.activeUserId === u.id;
            const displayName = lang === 'hi' ? u.nameHi : lang === 'mr' ? u.nameMr : u.name;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => onSwitchDemoUser(u.id)}
                aria-pressed={active}
                className={`p-3.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                  active
                    ? 'border-teal-700 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {displayName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {u.role === 'manager' ? t.onboarding.roleManagerTitle : t.onboarding.roleUserTitle}
                  </div>
                </div>
                {active && <Check className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {profile.role === 'manager' && onOpenManager && (
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenManager}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold"
            >
              {t.nav.manager}
            </button>
          </div>
        )}
      </section>

      {/* Needs selection */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t.onboarding.stepNeeds}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {NEED_LIST.map((need) => {
            const active = profile.needs.includes(need);
            return (
              <button
                key={need}
                type="button"
                onClick={() => toggleNeed(need)}
                aria-pressed={active}
                className={`p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 ${
                  active
                    ? 'border-teal-700 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t.needs[need].label}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {t.needs[need].desc}
                  </div>
                </div>
                {active && <Check className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-1" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Language, Role, Theme & Text Size */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t.profile.accessibilitySettings}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{t.common.language}</span>
            <div className="flex flex-wrap gap-2">
              {([
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'mr', label: 'मराठी' },
              ] as Array<{ code: Language; label: string }>).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onUpdateProfile({ language: opt.code })}
                  aria-pressed={lang === opt.code}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border ${
                    lang === opt.code
                      ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 border-teal-700 dark:border-teal-500'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{t.profile.roleLabel}</span>
            <div className="flex flex-wrap gap-2">
              {([
                { key: 'user', label: t.onboarding.roleUserTitle },
                { key: 'manager', label: t.onboarding.roleManagerTitle },
              ] as Array<{ key: UserRole; label: string }>).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => onUpdateProfile({ role: opt.key })}
                  aria-pressed={profile.role === opt.key}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border ${
                    profile.role === opt.key
                      ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 border-teal-700 dark:border-teal-500'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{t.common.theme}</span>
            <div className="flex flex-wrap gap-2">
              {([
                { key: 'light', label: t.common.lightMode },
                { key: 'dark', label: t.common.darkMode },
              ] as Array<{ key: ThemeMode; label: string }>).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => onUpdateProfile({ theme: opt.key })}
                  aria-pressed={profile.theme === opt.key}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border ${
                    profile.theme === opt.key
                      ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 border-teal-700 dark:border-teal-500'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{t.common.textSize}</span>
            <div className="flex flex-wrap gap-2">
              {([
                { key: 'normal', label: t.common.textNormal },
                { key: 'large', label: t.common.textLarge },
                { key: 'xl', label: t.common.textXL },
              ] as Array<{ key: TextSize; label: string }>).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => onUpdateProfile({ textSize: opt.key })}
                  aria-pressed={profile.textSize === opt.key}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border ${
                    profile.textSize === opt.key
                      ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 border-teal-700 dark:border-teal-500'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Saved Places */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span>{t.profile.savedPlacesTitle}</span>
        </h2>
        {savedPlaces.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.profile.noSavedPlaces}</p>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {savedPlaces.map((p) => {
              const s = computePersonalizedScore(p, profile.needs, lang);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onOpenPassport(p.id)}
                  className="w-full p-4 sm:px-6 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {p.name[lang]}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t.categories[p.category]} · {p.code}
                    </div>
                  </div>
                  <span className="font-mono-num text-sm font-semibold text-teal-800 dark:text-teal-300 shrink-0">
                    {s.score !== null ? `${s.score}/100` : t.explore.scoreInsufficient}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* My Reports & Verification History */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {lang === 'hi' ? 'मेरी रिपोर्ट' : lang === 'mr' ? 'माझ्या तक्रारी' : 'My Reports'} ({myReports.length})
          </h2>
          {myReports.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'hi'
                ? 'इस प्रोफ़ाइल से अभी कोई रिपोर्ट दर्ज नहीं की गई है।'
                : lang === 'mr'
                ? 'या प्रोफाइलवरून अद्याप कोणतीही तक्रार नोंदवलेली नाही.'
                : 'No reports submitted by this profile yet.'}
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {myReports.slice(0, 5).map((r) => (
                <li key={r.id} className="py-2 flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                    {t.barrierCategories[r.category]} {r.code ? `(${r.code})` : ''}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 shrink-0">
                    {t.reportStatuses[r.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {lang === 'hi'
              ? 'सत्यापन इतिहास'
              : lang === 'mr'
              ? 'पडताळणी इतिहास'
              : 'Verification History'}{' '}
            ({myVotes.length})
          </h2>
          {myVotes.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'hi'
                ? 'अभी कोई सामुदायिक सत्यापन वोट दर्ज नहीं है।'
                : lang === 'mr'
                ? 'अद्याप कोणतेही सामुदायिक पडताळणी मत नोंदवलेले नाही.'
                : 'No community verification votes recorded yet.'}
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {myVotes.slice(0, 5).map((r) => (
                <li key={r.id} className="py-2 flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                    {t.barrierCategories[r.category]}
                  </span>
                  <span className="font-mono-num uppercase text-teal-700 dark:text-teal-400 shrink-0">
                    {r.votes[profile.activeUserId]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <a
          href="/access360-source.zip"
          download="access360-source.zip"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-950 text-sm font-semibold transition-colors"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>
            {lang === 'hi'
              ? 'प्रोजेक्ट कोड डाउनलोड करें (ZIP)'
              : lang === 'mr'
              ? 'प्रोजेक्ट कोड डाउनलोड करा (ZIP)'
              : 'Download Project Code (ZIP)'}
          </span>
        </a>

        <button
          type="button"
          onClick={onResetDemo}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-950/30"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t.common.resetDemoData}</span>
        </button>
      </div>
    </div>
  );
};
