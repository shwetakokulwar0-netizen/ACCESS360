import React, { useEffect, useState } from 'react';
import { getMediaBlob } from '../services/idbService';

interface IdbImageProps {
  idbKey: string;
  alt: string;
  className?: string;
}

export const IdbImage: React.FC<IdbImageProps> = ({ idbKey, alt, className = '' }) => {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    getMediaBlob(idbKey)
      .then((blob) => {
        if (active && blob) {
          objectUrl = URL.createObjectURL(blob);
          setSrc(objectUrl);
        }
      })
      .catch(() => {
        if (active) setSrc(null);
      });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [idbKey]);

  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400 ${className}`}>
        {alt}
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} referrerPolicy="no-referrer" />;
};

interface IdbVideoProps {
  idbKey: string;
  className?: string;
  ariaLabel: string;
  onTimeUpdate?: (seconds: number) => void;
}

export const IdbVideo: React.FC<IdbVideoProps> = ({
  idbKey,
  className = '',
  ariaLabel,
  onTimeUpdate,
}) => {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    getMediaBlob(idbKey)
      .then((blob) => {
        if (active && blob) {
          objectUrl = URL.createObjectURL(blob);
          setSrc(objectUrl);
        }
      })
      .catch(() => {
        if (active) setSrc(null);
      });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [idbKey]);

  if (!src) return null;

  return (
    <video
      src={src}
      controls
      preload="metadata"
      aria-label={ariaLabel}
      className={className}
      onTimeUpdate={(e) => onTimeUpdate?.((e.currentTarget as HTMLVideoElement).currentTime)}
    />
  );
};
