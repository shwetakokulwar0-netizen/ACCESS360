import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Flag,
  FolderOpen,
  Globe,
  MapPin,
  Phone,
  Printer,
  Route,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  AccessNeed,
  BarrierReport,
  FacilityKey,
  FacilityStatus,
  Language,
  Place,
} from '../types';
import { translations } from '../i18n/translations';
import { nandedStrings } from '../i18n/nandedStrings';
import { uiSimple } from '../i18n/uiSimple';
import { ALL_FACILITY_KEYS } from '../data/demoData';
import {
  getBundledPlacePhotos,
  getPlaceIllustration,
  getPlacePhotoFolder,
} from '../data/placeFolders';
import {
  computePersonalizedScore,
  daysSince,
  isPlaceAudited,
  isStaleDate,
  placeNeedsRecheck,
} from '../services/accessService';
import { saveMediaBlob } from '../services/idbService';
import { PlaceIllustration } from './PlaceIllustration';
import { FacilityStatusLabel } from './StatusIndicator';
import { IdbImage } from './IdbMedia';
import { PublicFolderGallery } from './PublicPlaceMedia';
import { CategoryIllustration } from './CategoryIllustration';
import { LeafletMap } from './LeafletMap';

interface AuditPatch {
  status: FacilityStatus;
  measurement?: string;
  note?: string;
  lastVerified: string;
  photoIdbKey?: string;
}

interface PassportViewProps {
  lang: Language;
  place: Place;
  needs: AccessNeed[];
  reports: BarrierReport[];
  isSaved: boolean;
  onToggleSave: (placeId: string) => void;
  onBack: () => void;
  onReportHere: (placeId: string) => void;
  onOpenJourney: (placeId: string) => void;
  onAddGalleryPhoto: (
    placeId: string,
    idbKey: string,
    caption: string,
    altText: string
  ) => void;
  onAuditFacility: (placeId: string, key: FacilityKey, patch: AuditPatch) => void;
  onMovePin: (placeId: string, lat: number, lng: number, confirmed?: boolean) => void;
}

export const PassportView: React.FC<PassportViewProps> = ({
  lang,
  place,
  needs,
  reports,
  isSaved,
  onToggleSave,
  onBack,
  onReportHere,
  onOpenJourney,
  onAddGalleryPhoto,
  onAuditFacility,
  onMovePin,
}) => {
  const t = translations[lang];
  const ns = nandedStrings[lang];
  const s = uiSimple[lang];
  const photoFolder = getPlacePhotoFolder(place.id);

  const [showBreakdown, setShowBreakdown] = useState(true);
  const [auditOpen, setAuditOpen] = useState(false);
  const [auditKey, setAuditKey] = useState<FacilityKey>('entrance');
  const [auditStatus, setAuditStatus] = useState<FacilityStatus>(place.facilities.entrance.status);
  const [auditMeasurement, setAuditMeasurement] = useState(place.facilities.entrance.measurement || '');
  const [auditDate, setAuditDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [auditNote, setAuditNote] = useState(place.facilities.entrance.note || '');
  const [auditPhotoFile, setAuditPhotoFile] = useState<File | null>(null);
  const [auditToast, setAuditToast] = useState<string | null>(null);

  // Gallery photo upload form with live preview + custom caption + alt text
  const [photoFormOpen, setPhotoFormOpen] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoAlt, setPhotoAlt] = useState('');
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const galleryFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!photoFile) {
      setPhotoPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(photoFile);
    setPhotoPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [photoFile]);

  // Pin search (OpenStreetMap Nominatim — one request per click)
  const [pinSearchQuery, setPinSearchQuery] = useState(place.name.en);
  const [pinSearching, setPinSearching] = useState(false);
  const [pinMatch, setPinMatch] = useState<{ lat: number; lng: number; name: string } | null>(null);
  const [pinNotice, setPinNotice] = useState<string | null>(null);

  const audited = isPlaceAudited(place);
  const scoreInfo = computePersonalizedScore(place, needs, lang);
  const staleAny = placeNeedsRecheck(place);
  const placeReports = reports.filter((r) => r.placeId === place.id);
  const liveReports = placeReports.filter(
    (r) => r.status === 'verified' || r.status === 'sent'
  );

  const flashToast = (msg: string) => {
    setAuditToast(msg);
    setTimeout(() => setAuditToast(null), 3500);
  };

  const selectFacilityForAudit = (key: FacilityKey) => {
    const rec = place.facilities[key];
    setAuditKey(key);
    setAuditStatus(rec.status);
    setAuditMeasurement(rec.measurement || '');
    setAuditDate(rec.lastVerified || new Date().toISOString().split('T')[0]);
    setAuditNote(rec.note || '');
    setAuditPhotoFile(null);
    setAuditOpen(true);
  };

  const handleSaveAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    let photoIdbKey: string | undefined;
    if (auditPhotoFile) {
      photoIdbKey = `audit-photo-${place.id}-${auditKey}-${Date.now()}`;
      await saveMediaBlob(photoIdbKey, auditPhotoFile);
    }
    onAuditFacility(place.id, auditKey, {
      status: auditStatus,
      measurement: auditMeasurement.trim() || undefined,
      note: auditNote.trim() || undefined,
      lastVerified: auditDate || new Date().toISOString().split('T')[0],
      photoIdbKey,
    });
    setAuditPhotoFile(null);
    flashToast(ns.auditSavedToast);
  };

  const handleSaveGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhotoError(null);
    if (!photoFile) {
      setPhotoError(ns.photoMissingFile);
      return;
    }
    if (!photoAlt.trim()) {
      setPhotoError(ns.photoMissingAlt);
      return;
    }
    setUploading(true);
    try {
      const key = `place-photo-${place.id}-${Date.now()}`;
      await saveMediaBlob(key, photoFile);
      onAddGalleryPhoto(
        place.id,
        key,
        photoCaption.trim() || photoAlt.trim(),
        photoAlt.trim()
      );
      setPhotoFile(null);
      setPhotoCaption('');
      setPhotoAlt('');
      setPhotoFormOpen(false);
      flashToast(ns.photoSavedToast);
    } finally {
      setUploading(false);
    }
  };

  const handlePinSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const term = pinSearchQuery.trim();
    if (!term) return;
    setPinSearching(true);
    setPinMatch(null);
    setPinNotice(null);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        `${term} Nanded Maharashtra India`
      )}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('HTTP');
      const data = (await res.json()) as Array<{
        lat: string;
        lon: string;
        display_name: string;
      }>;
      if (!data.length) {
        setPinNotice(ns.mapNotFound);
        return;
      }
      setPinMatch({
        lat: Number(Number(data[0].lat).toFixed(6)),
        lng: Number(Number(data[0].lon).toFixed(6)),
        name: data[0].display_name,
      });
    } catch {
      setPinNotice(ns.mapError);
    } finally {
      setPinSearching(false);
    }
  };

  const qrPayload = `ACCESS360:${place.code}`;

  return (
    <div className="space-y-8 pb-12">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.common.back}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAuditOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap"
          >
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            <span>{auditOpen ? ns.closeAuditBtn : ns.auditBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleSave(place.id)}
            aria-pressed={isSaved}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border text-sm font-medium whitespace-nowrap ${
              isSaved
                ? 'border-teal-700 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>{isSaved ? t.passport.savedPlace : t.passport.savePlace}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{t.passport.printPassport}</span>
          </button>
        </div>
      </div>

      {auditToast && (
        <div
          role="status"
          className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm font-medium text-emerald-900 dark:text-emerald-200 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{auditToast}</span>
        </div>
      )}

      {/* Live alert banners */}
      {liveReports.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 p-4 flex items-start gap-3 text-sm text-red-900 dark:text-red-200"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-red-700 dark:text-red-400" aria-hidden="true" />
          <div>
            <p className="font-semibold">{t.passport.liveAlertBanner}</p>
            <p className="text-xs mt-1">
              {liveReports
                .map((r) => `${t.barrierCategories[r.category]} (${t.reportStatuses[r.status]})`)
                .join(' · ')}
            </p>
          </div>
        </div>
      )}

      {staleAny && (
        <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/35 p-4 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
          <Clock className="w-5 h-5 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
          <p>{t.passport.staleWarning}</p>
        </div>
      )}

      {/* Audit this place form */}
      {auditOpen && (
        <section className="no-print rounded-2xl border-2 border-teal-600/40 dark:border-teal-500/40 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {ns.auditTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">{ns.auditSubtitle}</p>
          </div>

          <form onSubmit={handleSaveAudit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.passport.facilityChecklist}
                </span>
                <select
                  value={auditKey}
                  onChange={(e) => selectFacilityForAudit(e.target.value as FacilityKey)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                >
                  {ALL_FACILITY_KEYS.map((k) => (
                    <option key={k} value={k}>
                      {t.facilities[k]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Status
                </span>
                <select
                  value={auditStatus}
                  onChange={(e) => setAuditStatus(e.target.value as FacilityStatus)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                >
                  <option value="available">{t.statuses.available}</option>
                  <option value="unavailable">{t.statuses.unavailable}</option>
                  <option value="unknown">{t.statuses.unknown}</option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {ns.auditDateLabel}
                </span>
                <input
                  type="date"
                  value={auditDate}
                  onChange={(e) => setAuditDate(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {ns.measurementLabel}
                </span>
                <input
                  type="text"
                  value={auditMeasurement}
                  onChange={(e) => setAuditMeasurement(e.target.value)}
                  placeholder={ns.measurementPlaceholder}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {ns.facilityPhotoLabel}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setAuditPhotoFile(e.target.files?.[0] || null)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-300 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-teal-700 file:text-white file:text-xs"
                />
              </label>
            </div>

            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {ns.auditNoteLabel}
              </span>
              <textarea
                rows={2}
                value={auditNote}
                onChange={(e) => setAuditNote(e.target.value)}
                placeholder={ns.auditNotePlaceholder}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              />
            </label>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold"
              >
                {ns.saveAuditBtn}
              </button>
              <button
                type="button"
                onClick={() => setAuditOpen(false)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                {ns.closeAuditBtn}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Header & Score Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
            <span>{t.passport.title}</span>
            <span aria-hidden="true">·</span>
            <span>{t.categories[place.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{place.code}</span>
            {place.isDemoPlace && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-teal-800 dark:text-teal-300">{ns.demoSampleBadge}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 text-balance">
            {place.name[lang]}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {place.description[lang]}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
            <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">{t.passport.address}</dt>
                <dd>{place.address[lang]}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
              <Clock className="w-4 h-4 mt-0.5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">{t.passport.hours}</dt>
                <dd>{place.hours[lang] || ns.notYetAudited}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
              <Phone className="w-4 h-4 mt-0.5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">{t.passport.contact}</dt>
                <dd className={place.phone ? 'font-mono-num' : 'text-slate-500 dark:text-slate-400'}>
                  {place.phone || ns.notYetAudited}
                </dd>
              </div>
            </div>
            {place.website && (
              <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                <Globe className="w-4 h-4 mt-0.5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'hi' ? 'आधिकारिक वेबसाइट' : lang === 'mr' ? 'अधिकृत वेबसाइट' : 'Official website'}
                  </dt>
                  <dd className="truncate">
                    <a
                      href={place.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 dark:text-teal-400 hover:underline font-medium"
                    >
                      {place.website.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                  </dd>
                </div>
              </div>
            )}
          </dl>

          {place.photoObservation && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 p-4 flex items-start gap-3">
              <Eye className="w-4 h-4 mt-0.5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <div className="space-y-1 text-sm">
                <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                  {lang === 'hi'
                    ? 'फ़ोटो अवलोकन — प्रमाणित ऑन-साइट ऑडिट नहीं'
                    : lang === 'mr'
                    ? 'फोटो निरीक्षण — हे प्रमाणित प्रत्यक्ष ऑडिट नाही'
                    : 'Photo observation — not a certified on-site audit'}
                </div>
                <p className="text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                  {place.photoObservation[lang]}
                </p>
              </div>
            </div>
          )}

          {/* Embedded Interactive Map + Pin Confirmation */}
          <div className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {ns.pinLocationTitle}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-mono-num">
                  {place.lat.toFixed(5)}, {place.lng.toFixed(5)} ·{' '}
                  <span
                    className={
                      place.isPinConfirmed || place.isDemoPlace
                        ? 'text-teal-700 dark:text-teal-400 font-sans font-semibold'
                        : 'text-amber-800 dark:text-amber-300 font-sans font-semibold'
                    }
                  >
                    {place.isDemoPlace
                      ? ns.demoSampleBadge
                      : place.isPinConfirmed
                        ? ns.confirmedPin
                        : ns.approximatePin}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=17/${place.lat}/${place.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <span>OpenStreetMap</span>
                </a>

                {!place.isDemoPlace && !place.isPinConfirmed && (
                  <button
                    type="button"
                    onClick={() => {
                      onMovePin(place.id, place.lat, place.lng, true);
                      flashToast(ns.pinConfirmedToast);
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
                  >
                    {ns.confirmPinBtn}
                  </button>
                )}
              </div>
            </div>

            <LeafletMap
              places={[place]}
              needs={needs}
              lang={lang}
              onSelectPlace={() => {}}
              onMovePin={
                !place.isDemoPlace
                  ? (pid, lat, lng) => {
                      onMovePin(pid, lat, lng, false);
                      flashToast(ns.movePinToast);
                    }
                  : undefined
              }
              heightClass="h-[260px]"
              singleZoom={16}
              hidePassportButton
            />

            {!place.isDemoPlace && (
              <>
                <p className="text-xs text-slate-500 dark:text-slate-400">{ns.pinInstructions}</p>

                <form onSubmit={handlePinSearch} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={pinSearchQuery}
                    onChange={(e) => setPinSearchQuery(e.target.value)}
                    placeholder={ns.findOnMapPlaceholder}
                    aria-label={ns.findOnMapLabel}
                    className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="submit"
                    disabled={pinSearching || !pinSearchQuery.trim()}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 disabled:opacity-50"
                  >
                    {pinSearching ? ns.findingOnMap : ns.findOnMapBtn}
                  </button>
                </form>

                {pinNotice && <p className="text-xs text-amber-800 dark:text-amber-300">{pinNotice}</p>}
                {pinMatch && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-teal-50 dark:bg-teal-950/40 rounded-lg p-2.5 text-teal-900 dark:text-teal-200">
                    <span className="truncate flex-1">{pinMatch.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onMovePin(place.id, pinMatch.lat, pinMatch.lng, true);
                        setPinMatch(null);
                        flashToast(ns.pinConfirmedToast);
                      }}
                      className="min-h-[32px] px-3 py-1 rounded-md bg-teal-700 text-white font-semibold shrink-0"
                    >
                      {ns.applyFoundPin}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={() => onReportHere(place.id)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap"
            >
              <Flag className="w-4 h-4" aria-hidden="true" />
              <span>{t.passport.reportBarrierHere}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenJourney(place.id)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold whitespace-nowrap"
            >
              <Route className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>{t.passport.planJourneyHere}</span>
            </button>
          </div>
        </div>

        {/* Personalized Score Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {t.passport.scoreTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {needs.length > 0
                  ? `${t.passport.needMatchPrefix}: ${needs.map((n) => t.needs[n].label).join(', ')}`
                  : t.explore.noNeedsHint}
              </p>
            </div>
            <div className="text-right shrink-0">
              {audited && scoreInfo.score !== null ? (
                <div className="font-mono-num text-3xl font-bold text-slate-900 dark:text-slate-50">
                  {scoreInfo.score}
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/100</span>
                </div>
              ) : (
                <div className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {ns.notYetAudited}
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {scoreInfo.explanation}
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums border-t border-slate-100 dark:border-slate-800 pt-3">
            <span>{scoreInfo.availableCount} {t.passport.availableCount}</span>
            <span>·</span>
            <span>{scoreInfo.unavailableCount} {t.passport.unavailableCount}</span>
            <span>·</span>
            <span>{scoreInfo.unknownCount} {t.passport.unknownCount}</span>
          </div>

          {audited && (
            <>
              <button
                type="button"
                onClick={() => setShowBreakdown((v) => !v)}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline no-print"
              >
                {t.passport.howCalculated}
              </button>

              {showBreakdown && (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-56 overflow-y-auto pr-1">
                  {scoreInfo.items.map((item) => (
                    <li key={item.facilityKey} className="py-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {t.facilities[item.facilityKey]}
                        </div>
                        <div className="text-slate-500 dark:text-slate-400">{item.reason}</div>
                      </div>
                      <div className="font-mono-num shrink-0 text-slate-700 dark:text-slate-300">
                        {item.status === 'unknown' ? '—' : `${Number(item.earned.toFixed(1))}/${item.weight}`}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </section>

      {/* 12-item Accessibility Checklist */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
            {t.passport.facilityChecklist}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {place.isDemoPlace ? t.passport.demoNote : ns.unauditedCardNote}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {ALL_FACILITY_KEYS.map((key) => {
            const rec = place.facilities[key];
            const hasDate = Boolean(rec.lastVerified);
            const stale = hasDate && isStaleDate(rec.lastVerified);
            const age = hasDate ? daysSince(rec.lastVerified) : 0;
            return (
              <div
                key={key}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                    {t.facilities[key]}
                  </div>
                  {rec.measurement && (
                    <div className="text-xs font-mono-num text-teal-800 dark:text-teal-300">
                      {ns.measurementPrefix}: {rec.measurement}
                    </div>
                  )}
                  {rec.note && (
                    <p className="text-xs text-slate-600 dark:text-slate-400">{rec.note}</p>
                  )}
                  {rec.photoIdbKey && (
                    <IdbImage
                      idbKey={rec.photoIdbKey}
                      alt={`${t.facilities[key]} — ${place.name[lang]}`}
                      className="mt-2 w-40 h-28 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                    />
                  )}
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                  <FacilityStatusLabel status={rec.status} lang={lang} isStale={stale} />
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                    {hasDate
                      ? `${t.common.lastVerified}: ${rec.lastVerified} (${age === 0 ? t.common.today : `${age} ${t.common.daysAgo}`})`
                      : ns.notYetAudited}
                  </span>
                  <button
                    type="button"
                    onClick={() => selectFacilityForAudit(key)}
                    className="no-print text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    {ns.auditBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gallery & Printable QR Code */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {t.passport.galleryTitle}
            </h2>
            <button
              type="button"
              onClick={() => setPhotoFormOpen((v) => !v)}
              className="no-print inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{ns.addPhotoHint}</span>
            </button>
          </div>

          {photoFormOpen && (
            <form
              onSubmit={handleSaveGalleryPhoto}
              className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {ns.addPhotoTitle}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={galleryFileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => galleryFileRef.current?.click()}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  {ns.choosePhotoBtn}
                </button>
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {photoFile ? photoFile.name : '—'}
                </span>
              </div>

              {photoPreviewUrl && (
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {s.photoPreviewLabel}
                  </div>
                  <img
                    src={photoPreviewUrl}
                    alt={photoAlt.trim() || s.photoPreviewLabel}
                    className="w-48 h-36 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
              )}

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {ns.captionLabel}
                </span>
                <input
                  type="text"
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder={ns.captionPlaceholder}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {ns.altTextLabel}
                </span>
                <input
                  type="text"
                  value={photoAlt}
                  onChange={(e) => setPhotoAlt(e.target.value)}
                  placeholder={ns.altTextPlaceholder}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                />
              </label>

              {photoError && (
                <p role="alert" className="text-xs font-medium text-red-700 dark:text-red-400">
                  {photoError}
                </p>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold disabled:opacity-50"
              >
                {uploading ? t.common.loading : ns.savePhotoBtn}
              </button>
            </form>
          )}

          {/* Exact shared folder path info */}
          <div className="no-print flex flex-wrap items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/70 rounded-xl px-3 py-2">
            <FolderOpen className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
            <span>{s.publicFolderLabel}:</span>
            <code className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
              {photoFolder}
            </code>
            <span>· {s.publicFolderHint}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PublicFolderGallery place={place} lang={lang} />

            {place.images.map((img) => (
              <figure
                key={img.id}
                className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800">
                  <PlaceIllustration image={img} lang={lang} />
                </div>
                <figcaption className="p-3 text-xs text-slate-600 dark:text-slate-400">
                  {img.caption[lang]}
                  {img.isIllustration && (
                    <span className="ml-1.5 font-medium text-slate-500 dark:text-slate-400">
                      · {s.illustrationLabel}
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}

            {place.images.length === 0 &&
              getBundledPlacePhotos(place.id).length === 0 &&
              !getPlaceIllustration(place.id) && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="aspect-[4/3] w-full">
                  <CategoryIllustration category={place.category} lang={lang} />
                </div>
                <div className="p-3 flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span>{s.illustrationLabel}</span>
                  <button
                    type="button"
                    onClick={() => setPhotoFormOpen(true)}
                    className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    {ns.addPhotoHint}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Printable QR Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {t.passport.qrTitle}
          </h2>
          <div className="p-4 rounded-xl bg-white border border-slate-200" id={`qr-svg-${place.id}`}>
            <QRCodeSVG
              value={qrPayload}
              size={168}
              level="M"
              title={`${t.passport.qrTitle} ${place.code}`}
            />
          </div>
          <div className="font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.passport.passportId}: {place.code}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs">
            {t.passport.qrDesc}
          </p>
          <div className="no-print flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{t.passport.printPassport}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const svg = document.querySelector(`#qr-svg-${place.id} svg`);
                if (!svg) return;
                const serializer = new XMLSerializer();
                const source = serializer.serializeToString(svg);
                const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${place.code}-qr.svg`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-semibold"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download QR</span>
            </button>
          </div>
        </div>
      </section>

      {/* Recent community reports for this place */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
          {t.passport.recentReports}
        </h2>
        {placeReports.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.passport.noReportsHere}</p>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {placeReports.map((r) => (
              <div key={r.id} className="p-4 sm:px-6 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {t.barrierCategories[r.category]}
                    {r.isDemo ? ` · ${ns.demoSampleBadge}` : ''}
                  </span>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.reportStatuses[r.status]} · {t.severities[r.severity]} · {r.createdAt}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{r.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
