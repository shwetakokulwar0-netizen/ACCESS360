import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Flag, MapPin, Search, Sparkles, X } from 'lucide-react';
import { BarrierReport, Language, Place } from '../types';
import { translations } from '../i18n/translations';
import { ALL_FACILITY_KEYS } from '../data/demoData';

interface GlobalSearchModalProps {
  open: boolean;
  lang: Language;
  places: Place[];
  reports: BarrierReport[];
  onClose: () => void;
  onSelectPlace: (placeId: string) => void;
  onOpenReports: () => void;
}

const LABELS = {
  en: {
    placeholder: 'Search places, reports, or features (e.g. ramp, lift, Nanded)…',
    places: 'Places',
    reports: 'Reports',
    features: 'Accessibility Features',
    noResults: 'No matching places, reports, or features found.',
    hint: 'Type to search instantly across Nanded places, demo reports, and 12 accessibility features.',
  },
  hi: {
    placeholder: 'स्थान, रिपोर्ट या सुविधा खोजें (जैसे रैंप, लिफ्ट, नांदेड़)…',
    places: 'स्थान',
    reports: 'रिपोर्ट',
    features: 'सुगम्यता सुविधाएँ',
    noResults: 'कोई मिलान नहीं मिला।',
    hint: 'स्थान, रिपोर्ट और 12 सुविधाओं में तुरंत खोजने के लिए लिखें।',
  },
  mr: {
    placeholder: 'ठिकाणे, तक्रारी किंवा सुविधा शोधा (उदा. रॅम्प, लिफ्ट, नांदेड)…',
    places: 'ठिकाणे',
    reports: 'तक्रारी',
    features: 'सुलभता सुविधा',
    noResults: 'जुळणारे काहीही सापडले नाही.',
    hint: 'नांदेड ठिकाणे, तक्रारी आणि 12 सुविधांमध्ये झटपट शोधण्यासाठी टाइप करा.',
  },
};

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  lang,
  places,
  reports,
  onClose,
  onSelectPlace,
  onOpenReports,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const t = translations[lang];
  const l = LABELS[lang];

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const placeMatches = useMemo(() => {
    if (!q) return places.slice(0, 5);
    return places
      .filter(
        (p) =>
          p.name.en.toLowerCase().includes(q) ||
          p.name[lang].toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          t.categories[p.category].toLowerCase().includes(q) ||
          p.address[lang].toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [places, q, lang, t.categories]);

  const reportMatches = useMemo(() => {
    if (!q) return [];
    return reports
      .filter(
        (r) =>
          r.description.toLowerCase().includes(q) ||
          (r.code || '').toLowerCase().includes(q) ||
          t.barrierCategories[r.category].toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [reports, q, t.barrierCategories]);

  const featureMatches = useMemo(() => {
    if (!q) return [];
    return ALL_FACILITY_KEYS.filter(
      (k) =>
        t.facilities[k].toLowerCase().includes(q) ||
        k.toLowerCase().includes(q)
    );
  }, [q, t.facilities]);

  if (!open) return null;

  const hasAny = placeMatches.length > 0 || reportMatches.length > 0 || featureMatches.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-sm p-4 pt-16"
      role="dialog"
      aria-modal="true"
      aria-label={l.placeholder}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={l.placeholder}
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {!q && <p className="text-xs text-slate-500 dark:text-slate-400">{l.hint}</p>}

          {!hasAny && q && (
            <p className="text-sm text-slate-600 dark:text-slate-400 py-6 text-center">
              {l.noResults}
            </p>
          )}

          {placeMatches.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2">
                {l.places}
              </div>
              {placeMatches.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectPlace(p.id);
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                >
                  <MapPin className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {p.name[lang]}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t.categories[p.category]} · {p.code}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {reportMatches.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2">
                {l.reports}
              </div>
              {reportMatches.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onOpenReports();
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                >
                  <Flag className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {t.barrierCategories[r.category]} {r.code ? `(${r.code})` : ''}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {r.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {featureMatches.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2">
                {l.features}
              </div>
              <div className="flex flex-wrap gap-2 px-2">
                {featureMatches.map((k) => {
                  const placesWith = places.filter((p) => p.facilities[k].status === 'available');
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        if (placesWith[0]) onSelectPlace(placesWith[0].id);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/50 text-xs font-semibold text-teal-900 dark:text-teal-200"
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {t.facilities[k]} ({placesWith.length})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
