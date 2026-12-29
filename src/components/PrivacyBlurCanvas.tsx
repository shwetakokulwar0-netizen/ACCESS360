import React, { useEffect, useRef, useState } from 'react';
import { EyeOff, RotateCcw, Undo2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface PrivacyBlurCanvasProps {
  file: File;
  lang: Language;
  onChangeBlob: (blob: Blob, wasBlurred: boolean) => void;
}

export const PrivacyBlurCanvas: React.FC<PrivacyBlurCanvasProps> = ({
  file,
  lang,
  onChangeBlob,
}) => {
  const t = translations[lang];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const drawingRef = useRef(false);
  const historyRef = useRef<ImageData[]>([]);
  const [brushSize, setBrushSize] = useState(32);
  const [blurCount, setBlurCount] = useState(0);

  const exportBlob = (count: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => {
        if (blob) onChangeBlob(blob, count > 0);
      },
      'image/jpeg',
      0.86
    );
  };

  useEffect(() => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxW = 720;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      historyRef.current = [];
      setBlurCount(0);
      exportBlob(0);
    };
    img.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pixelateAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.round(((clientX - rect.left) / rect.width) * canvas.width);
    const y = Math.round(((clientY - rect.top) / rect.height) * canvas.height);

    const half = Math.round(brushSize / 2);
    const sx = Math.max(0, x - half);
    const sy = Math.max(0, y - half);
    const sw = Math.min(canvas.width - sx, brushSize);
    const sh = Math.min(canvas.height - sy, brushSize);
    if (sw <= 0 || sh <= 0) return;

    const blockSize = Math.max(8, Math.round(brushSize / 4));
    const imgData = ctx.getImageData(sx, sy, sw, sh);
    const d = imgData.data;

    for (let by = 0; by < sh; by += blockSize) {
      for (let bx = 0; bx < sw; bx += blockSize) {
        let r = 0, g = 0, b = 0, c = 0;
        for (let py = by; py < Math.min(sh, by + blockSize); py++) {
          for (let px = bx; px < Math.min(sw, bx + blockSize); px++) {
            const i = (py * sw + px) * 4;
            r += d[i];
            g += d[i + 1];
            b += d[i + 2];
            c++;
          }
        }
        if (c === 0) continue;
        r = Math.round(r / c);
        g = Math.round(g / c);
        b = Math.round(b / c);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(sx + bx, sy + by, blockSize, blockSize);
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (historyRef.current.length > 15) historyRef.current.shift();
    }
    drawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    pixelateAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    pixelateAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const next = blurCount + 1;
    setBlurCount(next);
    exportBlob(next);
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || historyRef.current.length === 0) return;
    const ctx = canvas.getContext('2d');
    const prev = historyRef.current.pop();
    if (ctx && prev) {
      ctx.putImageData(prev, 0, 0);
      const next = Math.max(0, blurCount - 1);
      setBlurCount(next);
      exportBlob(next);
    }
  };

  const handleReset = () => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    historyRef.current = [];
    setBlurCount(0);
    exportBlob(0);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
          <EyeOff className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          {t.report.blurToolTitle}
        </span>
        {blurCount > 0 && (
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {t.report.blurDoneBadge}
          </span>
        )}
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400">{t.report.blurToolDesc}</p>

      <div className="border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-auto block touch-none cursor-crosshair"
          aria-label={t.report.blurToolDesc}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
          <span>{t.report.blurBrushSize}</span>
          <input
            type="range"
            min={18}
            max={64}
            step={2}
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="accent-teal-700 w-28"
          />
          <span className="font-mono-num">{brushSize}px</span>
        </label>
        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={handleUndo}
            disabled={historyRef.current.length === 0}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40"
          >
            <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
            {t.report.blurUndo}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            {t.report.blurReset}
          </button>
        </div>
      </div>
    </div>
  );
};
