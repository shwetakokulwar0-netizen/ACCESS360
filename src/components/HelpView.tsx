import React, { useEffect, useState } from 'react';
import {
  Captions,
  FileText,
  Play,
  QrCode,
  Route,
  ShieldAlert,
  Sparkles,
  Trash2,
  Triangle,
  Upload,
  Video,
} from 'lucide-react';
import { Language, VideoGuide } from '../types';
import { translations } from '../i18n/translations';
import { uiSimple } from '../i18n/uiSimple';
import { PUBLIC_VIDEO_FILES } from '../data/placeFolders';
import { deleteMediaBlob, saveMediaBlob } from '../services/idbService';
import { IdbVideo } from './IdbMedia';
import { AnimatedGuideCard, AnimatedGuideStep } from './AnimatedGuideCard';

interface HelpViewProps {
  lang: Language;
  videos: VideoGuide[];
  onUpdateVideo: (videoId: string, idbKey?: string, fileName?: string) => void;
  onOpenExplore: () => void;
  onOpenReport: () => void;
  onOpenRamp: () => void;
  onOpenCampusRoute: () => void;
  onOpenEmergency: () => void;
  onOpenQr: () => void;
  onStartDemo: () => void;
  onOpenWelcome: () => void;
}

const FIND_STEPS: AnimatedGuideStep[] = [
  {
    caption: {
      en: 'Search by name or pick a category',
      hi: 'नाम से खोजें या श्रेणी चुनें',
      mr: 'नावाने शोधा किंवा प्रकार निवडा',
    },
    detail: {
      en: 'Tap Places, type a Nanded place name, or filter by Transport, College, School, Religious, Shopping, or Public service.',
      hi: 'स्थान दबाएँ, नाम लिखें या श्रेणी के अनुसार फ़िल्टर करें।',
      mr: 'ठिकाणे दाबा, नाव लिहा किंवा प्रकारानुसार गाळा.',
    },
  },
  {
    caption: {
      en: 'Check pins on the map',
      hi: 'नक्शे पर पिन देखें',
      mr: 'नकाशावर पिन पहा',
    },
    detail: {
      en: 'Tap any pin to open quick info. You can also drag pins or use Find on map to look up a location on OpenStreetMap.',
      hi: 'जानकारी देखने के लिए पिन दबाएँ। स्थान सुधारने के लिए पिन खींच सकते हैं।',
      mr: 'माहितीसाठी पिन दाबा. जागा बदलण्यासाठी पिन ओढू शकता.',
    },
  },
  {
    caption: {
      en: 'Tap View on a place card',
      hi: 'कार्ड पर देखें बटन दबाएँ',
      mr: 'कार्डवरील पहा बटण दाबा',
    },
    detail: {
      en: 'Each compact card shows a photo (or colourful Illustration), name, category, status icon, and View button.',
      hi: 'हर छोटे कार्ड पर फ़ोटो या चित्रण, नाम, स्थिति और देखें बटन होता है।',
      mr: 'प्रत्येक छोट्या कार्डवर फोटो किंवा चित्र, नाव, स्थिती आणि पहा बटण असते.',
    },
  },
];

const PASSPORT_STEPS: AnimatedGuideStep[] = [
  {
    caption: {
      en: 'Read the 12-item checklist',
      hi: '12 सुविधाओं की सूची पढ़ें',
      mr: '12 सुविधांची यादी वाचा',
    },
    detail: {
      en: 'Check entrance, ramp, lift, toilet, parking, path, tactile paving, Braille, audio, visual alerts, hearing loop, and sign help.',
      hi: 'प्रवेश, रैंप, लिफ्ट, शौचालय, पार्किंग और अन्य सभी 12 बिंदु देखें।',
      mr: 'प्रवेश, रॅम्प, लिफ्ट, स्वच्छतागृह, पार्किंग आणि सर्व 12 बाबी पहा.',
    },
  },
  {
    caption: {
      en: 'Real places show honest status',
      hi: 'असली स्थानों की सही स्थिति',
      mr: 'खऱ्या ठिकाणांची खरी स्थिती',
    },
    detail: {
      en: 'Unaudited Nanded places show "Not yet audited". Once audited, your personal score appears with a plain explanation.',
      hi: 'ऑडिट से पहले वास्तविक स्थान "अभी ऑडिट नहीं हुआ" दिखते हैं।',
      mr: 'ऑडिटपूर्वी खरी ठिकाणे "अद्याप ऑडिट नाही" अशीच दिसतात.',
    },
  },
  {
    caption: {
      en: 'Print or scan the QR code',
      hi: 'QR कोड प्रिंट या स्कैन करें',
      mr: 'QR कोड प्रिंट किंवा स्कॅन करा',
    },
    detail: {
      en: 'Every passport has a printable QR code and short ID like A360-DEMO-01 for quick sharing at entrances.',
      hi: 'हर पासपोर्ट का प्रिंट होने योग्य QR कोड और आसान आईडी होता है।',
      mr: 'प्रत्येक पासपोर्टसाठी प्रिंट करण्यायोग्य QR कोड आणि आयडी आहे.',
    },
  },
];

const REPORT_STEPS: AnimatedGuideStep[] = [
  {
    caption: {
      en: 'Add a photo and details',
      hi: 'फ़ोटो और जानकारी जोड़ें',
      mr: 'फोटो आणि माहिती जोडा',
    },
    detail: {
      en: 'Pick the place, choose the problem type, add severity, and take or upload a photo. Voice typing works too.',
      hi: 'स्थान चुनें, समस्या बताएं और फ़ोटो जोड़ें। बोलकर लिखना भी उपलब्ध है।',
      mr: 'ठिकाण निवडा, अडचण सांगा आणि फोटो जोडा. बोलूनही लिहिता येते.',
    },
  },
  {
    caption: {
      en: 'Blur faces & number plates',
      hi: 'चेहरे और नंबर प्लेट ब्लर करें',
      mr: 'चेहरे व नंबर प्लेट ब्लर करा',
    },
    detail: {
      en: 'Drag your finger or mouse over people or vehicle plates before saving to protect privacy.',
      hi: 'सहेजने से पहले चेहरे और नंबर प्लेट पर उंगली या माउस घुमाकर ब्लर करें।',
      mr: 'जतन करण्यापूर्वी चेहरे आणि नंबर प्लेटवर बोट किंवा माउस फिरवून ब्लर करा.',
    },
  },
  {
    caption: {
      en: '3 Yes votes update it live',
      hi: '3 हाँ वोट से तुरंत अपडेट',
      mr: '3 होय मतांनी लगेच अपडेट',
    },
    detail: {
      en: 'When 3 community users confirm the problem, the passport updates right away until a manager marks it Fixed.',
      hi: '3 लोग पुष्टि करते ही पासपोर्ट तुरंत अपडेट हो जाता है।',
      mr: '3 लोकांनी पुष्टी करताच पासपोर्ट लगेच अपडेट होतो.',
    },
  },
];

const RAMP_STEPS: AnimatedGuideStep[] = [
  {
    caption: {
      en: 'Place phone flat & calibrate',
      hi: 'फोन समतल रखकर कैलिब्रेट करें',
      mr: 'फोन सपाट ठेवून कॅलिब्रेट करा',
    },
    detail: {
      en: 'Set your phone flat on level ground first and tap Calibrate so zero is accurate.',
      hi: 'पहले फोन को समतल ज़मीन पर रखकर शून्य सेट करें।',
      mr: 'प्रथम फोन सपाट जमिनीवर ठेवून शून्य सेट करा.',
    },
  },
  {
    caption: {
      en: 'Lay phone along the ramp',
      hi: 'फोन को रैंप की दिशा में रखें',
      mr: 'फोन रॅम्पवर सरळ ठेवा',
    },
    detail: {
      en: 'Measure the slope angle or enter rise and ramp length manually on any device.',
      hi: 'ढलान मापें या ऊँचाई और लंबाई हाथ से भरें।',
      mr: 'उतार मोजा किंवा उंची व लांबी हाताने भरा.',
    },
  },
  {
    caption: {
      en: 'Compare with 1:12 (~4.8°)',
      hi: '1:12 (~4.8°) से तुलना करें',
      mr: '1:12 (~4.8°) शी तुलना करा',
    },
    detail: {
      en: 'Remember Ramp Check is always an estimate — gentle slopes near 4.8° or lower are easiest for wheelchair users.',
      hi: 'ध्यान रखें यह केवल अनुमान है — 4.8° या कम ढलान सबसे आसान है।',
      mr: 'लक्षात ठेवा हा केवळ अंदाज आहे — 4.8° किंवा कमी उतार सर्वात सोपा असतो.',
    },
  },
];

export const HelpView: React.FC<HelpViewProps> = ({
  lang,
  videos,
  onUpdateVideo,
  onOpenExplore,
  onOpenReport,
  onOpenRamp,
  onOpenCampusRoute,
  onOpenEmergency,
  onOpenQr,
  onStartDemo,
  onOpenWelcome,
}) => {
  const t = translations[lang];
  const s = uiSimple[lang];
  const [showCaptions, setShowCaptions] = useState(true);
  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});
  const [currentTimes, setCurrentTimes] = useState<Record<string, number>>({});
  const [publicExists, setPublicExists] = useState<Record<string, boolean>>({});

  useEffect(() => {
    videos.forEach((vid) => {
      const file = PUBLIC_VIDEO_FILES[vid.id];
      if (!file) return;
      fetch(`/videos/${file}`, { method: 'HEAD' })
        .then((res) => {
          const ok = res.ok && (res.headers.get('content-type') || '').includes('video');
          setPublicExists((prev) => ({ ...prev, [vid.id]: ok }));
        })
        .catch(() => {
          setPublicExists((prev) => ({ ...prev, [vid.id]: false }));
        });
    });
  }, [videos]);

  const parseSec = (mmss: string): number => {
    const [m, sec] = mmss.split(':').map(Number);
    return (m || 0) * 60 + (sec || 0);
  };

  const handleUpload = async (videoId: string, file: File) => {
    const key = `guide-video-${videoId}-${Date.now()}`;
    await saveMediaBlob(key, file);
    onUpdateVideo(videoId, key, file.name);
  };

  const handleRemove = async (video: VideoGuide) => {
    if (video.idbKey) {
      await deleteMediaBlob(video.idbKey).catch(() => {});
    }
    onUpdateVideo(video.id, undefined, undefined);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-12">
      {/* Header */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {s.helpTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {s.helpSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenWelcome}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 text-sm font-semibold"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>{s.welcomeReplay}</span>
        </button>
      </section>

      {/* Quick Tools Grid */}
      <section className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={onOpenRamp}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-teal-500"
        >
          <Triangle className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span>{t.nav.rampCheck}</span>
        </button>
        <button
          type="button"
          onClick={onOpenCampusRoute}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-teal-500"
        >
          <Route className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span>{t.nav.campusRoute}</span>
        </button>
        <button
          type="button"
          onClick={onOpenQr}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-teal-500"
        >
          <QrCode className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span>{t.nav.qrScan}</span>
        </button>
        <button
          type="button"
          onClick={onStartDemo}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-sm font-semibold text-teal-900 dark:text-teal-200"
        >
          <Play className="w-4 h-4" aria-hidden="true" />
          <span>{t.landing.ctaStartDemo}</span>
        </button>
        <button
          type="button"
          onClick={onOpenEmergency}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-sm font-semibold text-red-800 dark:text-red-300"
        >
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          <span>{t.nav.emergency}</span>
        </button>
      </section>

      {/* 4 Built-in Animated How-To Guides */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
            {s.animatedGuidesTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {s.animatedGuidesHint}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatedGuideCard
            kind="find"
            title={s.guideFindTitle}
            steps={FIND_STEPS}
            lang={lang}
            onTryNow={onOpenExplore}
            tryLabel={s.bigFindTitle}
          />
          <AnimatedGuideCard
            kind="passport"
            title={s.guidePassportTitle}
            steps={PASSPORT_STEPS}
            lang={lang}
            onTryNow={onOpenExplore}
            tryLabel={s.bigFindTitle}
          />
          <AnimatedGuideCard
            kind="report"
            title={s.guideReportTitle}
            steps={REPORT_STEPS}
            lang={lang}
            onTryNow={onOpenReport}
            tryLabel={s.bigReportTitle}
          />
          <AnimatedGuideCard
            kind="ramp"
            title={s.guideRampTitle}
            steps={RAMP_STEPS}
            lang={lang}
            onTryNow={onOpenRamp}
            tryLabel={t.nav.rampCheck}
          />
        </div>
      </section>

      {/* User's own Video Slots from public/videos/ */}
      <section className="space-y-4 border-t border-slate-200 dark:border-slate-800 pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
              {s.ownVideosTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {s.ownVideosHint}
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer min-h-[40px]">
            <input
              type="checkbox"
              checked={showCaptions}
              onChange={(e) => setShowCaptions(e.target.checked)}
              className="w-4 h-4 accent-teal-700"
            />
            <Captions className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <span>{t.videos.showCaptions}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((vid) => {
            const file = PUBLIC_VIDEO_FILES[vid.id] || `${vid.id}.mp4`;
            const hasPublicFile = Boolean(publicExists[vid.id]);
            const sec = currentTimes[vid.id] || 0;
            const activeCue =
              vid.captions.find((c) => sec >= parseSec(c.start) && sec <= parseSec(c.end)) ||
              vid.captions[0];
            const transcriptOpen = !!openTranscripts[vid.id];

            return (
              <article
                key={vid.id}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
              >
                <div className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                  {vid.idbKey ? (
                    <IdbVideo
                      idbKey={vid.idbKey}
                      ariaLabel={vid.title[lang]}
                      className="w-full max-h-[260px] bg-black block"
                      onTimeUpdate={(sVal) => setCurrentTimes((prev) => ({ ...prev, [vid.id]: sVal }))}
                    />
                  ) : hasPublicFile ? (
                    <video
                      src={`/videos/${file}`}
                      controls
                      preload="metadata"
                      aria-label={vid.title[lang]}
                      className="w-full max-h-[260px] bg-black block"
                      onTimeUpdate={(e) =>
                        setCurrentTimes((prev) => ({
                          ...prev,
                          [vid.id]: (e.currentTarget as HTMLVideoElement).currentTime,
                        }))
                      }
                    />
                  ) : (
                    <div className="p-7 flex flex-col items-center justify-center text-center space-y-3 min-h-[180px]">
                      <Video className="w-9 h-9 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                      <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs">
                        {s.videoMissingNote}
                      </p>
                      <code className="text-[11px] font-mono-num bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-lg text-slate-800 dark:text-slate-200">
                        public/videos/{file}
                      </code>
                      <label className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold cursor-pointer">
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        <span>{t.videos.uploadOwnVideo}</span>
                        <input
                          type="file"
                          accept="video/*"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleUpload(vid.id, f);
                            e.target.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}

                  {showCaptions && activeCue && (
                    <div className="bg-slate-900 text-white text-xs px-4 py-2.5 text-center">
                      <span className="font-mono-num text-teal-300 mr-2">[{activeCue.start}]</span>
                      {activeCue.text[lang]}
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono-num">
                        {vid.durationLabel}
                        {hasPublicFile && !vid.idbKey ? ` · ${s.videoReadyBadge}` : ''}
                        {vid.fileName ? ` · ${vid.fileName}` : ''}
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        {vid.title[lang]}
                      </h3>
                    </div>

                    {vid.idbKey && (
                      <button
                        type="button"
                        onClick={() => handleRemove(vid)}
                        className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg border border-red-300 dark:border-red-800 text-xs font-medium text-red-700 dark:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.videos.resetVideo}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {vid.description[lang]}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenTranscripts((prev) => ({ ...prev, [vid.id]: !prev[vid.id] }))
                    }
                    aria-expanded={transcriptOpen}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:underline min-h-[32px]"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.videos.transcriptTitle}</span>
                  </button>

                  {transcriptOpen && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {vid.transcript[lang]}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
