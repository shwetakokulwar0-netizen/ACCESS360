import React, { useState } from 'react';
import {
  Captions,
  FileText,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import { Language, VideoGuide } from '../types';
import { translations } from '../i18n/translations';
import { deleteMediaBlob, saveMediaBlob } from '../services/idbService';
import { IdbVideo } from './IdbMedia';

interface VideoGuidesViewProps {
  lang: Language;
  videos: VideoGuide[];
  onUpdateVideo: (videoId: string, idbKey?: string, fileName?: string) => void;
}

export const VideoGuidesView: React.FC<VideoGuidesViewProps> = ({
  lang,
  videos,
  onUpdateVideo,
}) => {
  const t = translations[lang];
  const [showCaptions, setShowCaptions] = useState(true);
  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});
  const [currentTimes, setCurrentTimes] = useState<Record<string, number>>({});

  const parseSec = (mmss: string): number => {
    const [m, s] = mmss.split(':').map(Number);
    return (m || 0) * 60 + (s || 0);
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
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t.videos.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.videos.subtitle}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.videos.noAutoplayNote}</p>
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

      <div className="space-y-6">
        {videos.map((vid) => {
          const sec = currentTimes[vid.id] || 0;
          const activeCue =
            vid.captions.find((c) => sec >= parseSec(c.start) && sec <= parseSec(c.end)) ||
            vid.captions[0];
          const transcriptOpen = !!openTranscripts[vid.id];

          return (
            <article
              key={vid.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <div className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                {vid.idbKey ? (
                  <IdbVideo
                    idbKey={vid.idbKey}
                    ariaLabel={vid.title[lang]}
                    className="w-full max-h-[380px] bg-black block"
                    onTimeUpdate={(s) => setCurrentTimes((prev) => ({ ...prev, [vid.id]: s }))}
                  />
                ) : (
                  <div className="p-10 flex flex-col items-center justify-center text-center space-y-3 min-h-[210px]">
                    <Video className="w-10 h-10 text-teal-700 dark:text-teal-400 opacity-80" aria-hidden="true" />
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 max-w-md">
                      {t.videos.noVideoYet}
                    </p>
                    <label className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold cursor-pointer">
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
                  <div className="bg-slate-900 text-white text-xs sm:text-sm px-4 py-2.5 text-center">
                    <span className="font-mono-num text-teal-300 mr-2">[{activeCue.start}]</span>
                    {activeCue.text[lang]}
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                      {vid.durationLabel}
                      {vid.fileName ? ` · ${vid.fileName}` : ''}
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      {vid.title[lang]}
                    </h2>
                  </div>

                  {vid.idbKey && (
                    <button
                      type="button"
                      onClick={() => handleRemove(vid)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-red-300 dark:border-red-800 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.videos.resetVideo}</span>
                    </button>
                  )}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400">{vid.description[lang]}</p>

                <button
                  type="button"
                  onClick={() =>
                    setOpenTranscripts((prev) => ({ ...prev, [vid.id]: !prev[vid.id] }))
                  }
                  aria-expanded={transcriptOpen}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:underline min-h-[36px]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>{t.videos.transcriptTitle}</span>
                </button>

                {transcriptOpen && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-2">
                    <p>{vid.transcript[lang]}</p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
