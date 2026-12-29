import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Clock,
  HelpCircle,
  List,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  QrCode,
  Search,
  XCircle,
} from 'lucide-react';
import { AccessNeed, FacilityKey, Language, Place, PlaceCategory } from '../types';
import { translations } from '../i18n/translations';
import { nandedStrings } from '../i18n/nandedStrings';
import { uiSimple } from '../i18n/uiSimple';
import { NANDED_CATEGORY_ORDER } from '../data/demoData';
import {
  computePersonalizedScore,
  isPlaceAudited,
  placeNeedsRecheck,
} from '../services/accessService';
import { PublicPlaceThumb } from './PublicPlaceMedia';
import { LeafletMap } from './LeafletMap';

interface ExploreViewProps {
  lang: Language;
  places: Place[];
  needs: AccessNeed[];
  savedPlaceIds: string[];
  onToggleSave: (placeId: string) => void;
  onOpenPassport: (placeId: string) => void;
  onOpenQrScan: () => void;
  onMovePin: (placeId: string, lat: number, lng: number) => void;
  initialMobileView?: 'list' | 'map';
}

const CATEGORIES: Array<PlaceCategory | 'all'> = NANDED_CATEGORY_ORDER;

export const ExploreView: React.FC<ExploreViewProps> = ({
  lang,
  places,
  needs,
  savedPlaceIds,
  onToggleSave,
  onOpenPassport,
  onOpenQrScan,
  onMovePin,
  initialMobileView = 'list',
}) => {
  const t = translations[lang];
  const ns = nandedStrings[lang];
  const s = uiSimple[lang];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<PlaceCategory | 'all'>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [stepFreeOnly, setStepFreeOnly] = useState(false);
  const [recheckOnly, setRecheckOnly] = useState(false);
  const [featureFilter, setFeatureFilter] = useState<FacilityKey | ''>('');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locNotice, setLocNotice] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'list' | 'map'>(initialMobileView);

  // OpenStreetMap Nominatim single-request search
  const [mapQuery, setMapQuery] = useState('');
  const [mapSearching, setMapSearching] = useState(false);
  const [mapNotice, setMapNotice] = useState<string | null>(null);
  const [focusTarget, setFocusTarget] = useState<{
    lat: number;
    lng: number;
    zoom?: number;
    label?: string;
  } | null>(null);
  const [pinMovedToast, setPinMovedToast] = useState<string | null>(null);

  const distanceKm = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const requestLocation = () => {
    setLocNotice(null);
    if (!navigator.geolocation) {
      setLocNotice('Location not available in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserCoords(coords);
        setFocusTarget({ ...coords, zoom: 13, label: 'You are here' });
        setLocNotice('Showing distance from your current location.');
      },
      () => {
        setLocNotice('Location permission denied. Showing all Nanded places.');
      },
      { timeout: 8000 }
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (savedOnly && !savedPlaceIds.includes(p.id)) return false;
      if (stepFreeOnly && p.facilities.entrance.status !== 'available') return false;
      if (recheckOnly && !placeNeedsRecheck(p)) return false;
      if (featureFilter && p.facilities[featureFilter].status !== 'available') return false;
      if (!q) return true;
      return (
        p.name.en.toLowerCase().includes(q) ||
        p.name[lang].toLowerCase().includes(q) ||
        p.address[lang].toLowerCase().includes(q) ||
        t.categories[p.category].toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
      );
    });
  }, [places, category, savedOnly, stepFreeOnly, recheckOnly, featureFilter, query, savedPlaceIds, lang, t.categories]);

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setSavedOnly(false);
    setStepFreeOnly(false);
    setRecheckOnly(false);
    setFeatureFilter('');
  };

  const handleFindOnMap = async (e: React.FormEvent) => {
    e.preventDefault();
    const term = mapQuery.trim();
    if (!term) return;
    setMapSearching(true);
    setMapNotice(null);
    setMobileView('map');
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        `${term} Nanded Maharashtra India`
      )}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('HTTP error');
      const data = (await res.json()) as Array<{
        lat: string;
        lon: string;
        display_name: string;
      }>;
      if (!data.length) {
        setMapNotice(ns.mapNotFound);
        return;
      }
      const match = data[0];
      const lat = Number(match.lat);
      const lng = Number(match.lon);
      setFocusTarget({ lat, lng, zoom: 16, label: match.display_name });
      setMapNotice(`${ns.mapFoundPrefix}: ${match.display_name}`);
    } catch {
      setMapNotice(ns.mapError);
    } finally {
      setMapSearching(false);
    }
  };

  const handlePinDrag = (placeId: string, lat: number, lng: number) => {
    onMovePin(placeId, lat, lng);
    setPinMovedToast(ns.movePinToast);
    setTimeout(() => setPinMovedToast(null), 3500);
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Compact Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {s.bigFindTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {t.explore.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenQrScan}
          className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap"
        >
          <QrCode className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span>{t.explore.scanQr}</span>
        </button>
      </div>

      {/* Compact Search + Mobile View Switcher + Map Lookup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-center">
        <div className="relative lg:col-span-5">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.explore.searchPlaceholder}
            aria-label={t.explore.searchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
          />
        </div>

        <form onSubmit={handleFindOnMap} className="lg:col-span-7 flex gap-2 items-center">
          <div className="relative flex-1">
            <MapPin
              className="w-4 h-4 text-teal-700 dark:text-teal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={mapQuery}
              onChange={(e) => setMapQuery(e.target.value)}
              placeholder={ns.findOnMapPlaceholder}
              aria-label={ns.findOnMapLabel}
              className="w-full min-h-[44px] pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            disabled={mapSearching || !mapQuery.trim()}
            className="min-h-[44px] px-4 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold whitespace-nowrap disabled:opacity-50"
          >
            {mapSearching ? ns.findingOnMap : ns.findOnMapBtn}
          </button>
        </form>
      </div>

      {/* Category row & compact toggles */}
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t.common.filter}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
              category === cat
                ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 border-teal-700 dark:border-teal-500'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {cat === 'all' ? t.common.all : t.categories[cat]}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
          <label className="inline-flex items-center gap-1.5 cursor-pointer min-h-[32px]">
            <input
              type="checkbox"
              checked={savedOnly}
              onChange={(e) => setSavedOnly(e.target.checked)}
              className="w-4 h-4 accent-teal-700"
            />
            <span>{t.explore.savedOnly}</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer min-h-[32px]">
            <input
              type="checkbox"
              checked={stepFreeOnly}
              onChange={(e) => setStepFreeOnly(e.target.checked)}
              className="w-4 h-4 accent-teal-700"
            />
            <span>{t.explore.stepFreeOnly}</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer min-h-[32px]">
            <input
              type="checkbox"
              checked={recheckOnly}
              onChange={(e) => setRecheckOnly(e.target.checked)}
              className="w-4 h-4 accent-teal-700"
            />
            <span>{t.explore.needsRecheckOnly}</span>
          </label>
          <span className="font-mono-num text-slate-500 dark:text-slate-400">
            {filtered.length}
          </span>
        </div>
      </div>

      {/* Feature filter dropdown + My location */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <select
          aria-label="Filter by accessibility feature"
          value={featureFilter}
          onChange={(e) => setFeatureFilter(e.target.value as FacilityKey | '')}
          className="min-h-[36px] px-3 py-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200"
        >
          <option value="">All features</option>
          {(
            [
              'ramp',
              'lift',
              'pathway',
              'toilet',
              'parking',
              'audioAnnouncements',
              'visualAlerts',
              'tactilePath',
              'brailleSigns',
            ] as FacilityKey[]
          ).map((k) => (
            <option key={k} value={k}>
              {t.facilities[k]}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={requestLocation}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40"
        >
          <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Near me</span>
        </button>
        {locNotice && (
          <span role="status" className="text-xs text-slate-600 dark:text-slate-400">
            {locNotice}
          </span>
        )}
      </div>

      {/* Mobile List / Map toggle */}
      <div className="flex lg:hidden p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 w-fit" role="group" aria-label="View mode">
        <button
          type="button"
          onClick={() => setMobileView('list')}
          aria-pressed={mobileView === 'list'}
          className={`inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1 text-xs font-semibold rounded-lg ${
            mobileView === 'list'
              ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          <List className="w-4 h-4" aria-hidden="true" />
          <span>{t.explore.listView}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileView('map')}
          aria-pressed={mobileView === 'map'}
          className={`inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1 text-xs font-semibold rounded-lg ${
            mobileView === 'map'
              ? 'bg-white dark:bg-slate-950 text-teal-800 dark:text-teal-300 shadow-sm'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          <MapIcon className="w-4 h-4" aria-hidden="true" />
          <span>{t.explore.mapView}</span>
        </button>
      </div>

      {mapNotice && (
        <p role="status" className="text-xs text-teal-800 dark:text-teal-300">
          {mapNotice}
        </p>
      )}
      {pinMovedToast && (
        <p role="status" className="text-xs font-medium text-amber-800 dark:text-amber-300">
          {pinMovedToast}
        </p>
      )}

      {/* Side-by-side Map & Compact Place Cards (no long scrolling!) */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.common.noResults}</p>
          <button
            type="button"
            onClick={clearFilters}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 text-white text-sm font-semibold"
          >
            {t.explore.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Compact Cards Column */}
          <div
            className={`lg:col-span-6 space-y-2.5 lg:max-h-[540px] lg:overflow-y-auto lg:pr-1 ${
              mobileView === 'map' ? 'hidden lg:block' : 'block'
            }`}
          >
            {filtered.map((place) => {
              const audited = isPlaceAudited(place);
              const scoreInfo = computePersonalizedScore(place, needs, lang);
              const stale = placeNeedsRecheck(place);
              const saved = savedPlaceIds.includes(place.id);

              const ScoreIcon = !audited
                ? HelpCircle
                : scoreInfo.label === 'good'
                  ? CheckCircle2
                  : scoreInfo.label === 'partial'
                    ? AlertTriangle
                    : scoreInfo.label === 'limited'
                      ? XCircle
                      : HelpCircle;
              const scoreColor = !audited
                ? 'text-slate-600 dark:text-slate-400'
                : scoreInfo.label === 'good'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : scoreInfo.label === 'partial'
                    ? 'text-amber-700 dark:text-amber-400'
                    : scoreInfo.label === 'limited'
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-slate-600 dark:text-slate-400';

              const statusLabel = !audited
                ? ns.notYetAudited
                : scoreInfo.score !== null
                  ? `${scoreInfo.score}/100`
                  : t.explore.scoreInsufficient;

              return (
                <article
                  key={place.id}
                  className="flex items-center gap-3 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500/60 transition-colors"
                >
                  {/* Small thumbnail or colourful category Illustration */}
                  <button
                    type="button"
                    onClick={() => onOpenPassport(place.id)}
                    aria-label={`${s.viewBtn}: ${place.name[lang]}`}
                    className="w-24 h-20 sm:w-28 sm:h-[84px] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 block"
                  >
                    <PublicPlaceThumb place={place} lang={lang} />
                  </button>

                  {/* Compact info */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="truncate">{t.categories[place.category]}</span>
                      {place.isDemoPlace && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-teal-700 dark:text-teal-400 shrink-0">
                            {ns.demoSampleBadge}
                          </span>
                        </>
                      )}
                      {!place.isDemoPlace && !place.isPinConfirmed && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-700 dark:text-amber-400 shrink-0">
                            {ns.approximatePin}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50 leading-snug line-clamp-1">
                      {place.name[lang]}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                      <span className={`inline-flex items-center gap-1 font-semibold ${scoreColor}`}>
                        <ScoreIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{statusLabel}</span>
                      </span>
                      {userCoords && (
                        <span className="font-mono-num text-slate-500 dark:text-slate-400">
                          {distanceKm(userCoords.lat, userCoords.lng, place.lat, place.lng).toFixed(1)} km
                        </span>
                      )}
                      {stale && (
                        <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          <span>{t.common.needsRecheck}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Save + compact View button */}
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleSave(place.id)}
                      aria-pressed={saved}
                      aria-label={saved ? t.passport.savedPlace : t.passport.savePlace}
                      className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${saved ? 'fill-teal-700 text-teal-700 dark:fill-teal-400 dark:text-teal-400' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenPassport(place.id)}
                      className="min-h-[38px] px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-bold whitespace-nowrap"
                    >
                      {s.viewBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Map Column (visible alongside cards on desktop!) */}
          <div
            className={`lg:col-span-6 lg:sticky lg:top-20 space-y-1.5 ${
              mobileView === 'list' ? 'hidden lg:block' : 'block'
            }`}
          >
            <LeafletMap
              places={filtered}
              needs={needs}
              lang={lang}
              onSelectPlace={onOpenPassport}
              onMovePin={handlePinDrag}
              focusTarget={focusTarget}
              heightClass="h-[440px] lg:h-[520px]"
              showLegend
            />
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {s.exploreMapHint}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
