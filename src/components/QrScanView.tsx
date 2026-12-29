import React, { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { ArrowLeft, Camera, QrCode, Upload, X } from 'lucide-react';
import { Language, Place } from '../types';
import { translations } from '../i18n/translations';

interface QrScanViewProps {
  lang: Language;
  places: Place[];
  onBack: () => void;
  onFoundPlace: (placeId: string) => void;
}

export const QrScanView: React.FC<QrScanViewProps> = ({
  lang,
  places,
  onBack,
  onFoundPlace,
}) => {
  const t = translations[lang];
  const [manualCode, setManualCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const matchCode = (raw: string): Place | undefined => {
    const cleaned = raw.trim().toUpperCase().replace(/^ACCESS360:/, '');
    return places.find(
      (p) => p.code.toUpperCase() === cleaned || p.id.toUpperCase() === cleaned
    );
  };

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    setError(null);
    setStatus(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError(t.qr.cameraError);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setScanning(true);
      setStatus(t.qr.scanning);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
          scanFrame();
        }
      }, 100);
    } catch {
      setError(t.qr.cameraError);
    }
  };

  const scanFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !streamRef.current) return;

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imgData.data, imgData.width, imgData.height);
        if (code && code.data) {
          const found = matchCode(code.data);
          if (found) {
            setStatus(t.qr.detected);
            stopCamera();
            onFoundPlace(found.id);
            return;
          }
        }
      }
    }
    rafRef.current = requestAnimationFrame(scanFrame);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(data.data, data.width, data.height);
        if (code && code.data) {
          const found = matchCode(code.data);
          if (found) {
            onFoundPlace(found.id);
            URL.revokeObjectURL(url);
            return;
          }
        }
      }
      setError(t.qr.notFound);
      URL.revokeObjectURL(url);
    };
    img.src = url;
    e.target.value = '';
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const found = matchCode(manualCode);
    if (!found) {
      setError(t.qr.notFound);
      return;
    }
    onFoundPlace(found.id);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{t.common.back}</span>
      </button>

      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {t.qr.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.qr.subtitle}</p>
      </div>

      {/* Camera / Upload */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          {!scanning ? (
            <button
              type="button"
              onClick={startCamera}
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{t.qr.startCamera}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopCamera}
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{t.qr.stopCamera}</span>
            </button>
          )}

          <label className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>{t.qr.uploadImage}</span>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>

        {scanning && (
          <div className="rounded-xl overflow-hidden bg-slate-950 aspect-video relative">
            <video ref={videoRef} playsInline muted className="w-full h-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />
          </div>
        )}

        {status && (
          <p role="status" className="text-sm font-medium text-teal-800 dark:text-teal-300">
            {status}
          </p>
        )}
        {error && (
          <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
            {error}
          </p>
        )}
      </div>

      {/* Manual ID fallback */}
      <form
        onSubmit={handleManualSubmit}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
      >
        <label htmlFor="manual-qr-id" className="flex items-center gap-2 font-semibold text-sm text-slate-900 dark:text-slate-100">
          <QrCode className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span>{t.qr.manualEntry}</span>
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="manual-qr-id"
            type="text"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
            placeholder={t.qr.manualPlaceholder}
            className="flex-1 min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono-num"
          />
          <button
            type="submit"
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap"
          >
            {t.qr.openByCode}
          </button>
        </div>

        <div className="pt-2 space-y-2">
          <div className="text-xs text-slate-500 dark:text-slate-400">Quick demo codes:</div>
          <div className="flex flex-wrap gap-2">
            {places.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onFoundPlace(p.id)}
                className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono-num text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {p.code}
              </button>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
};
