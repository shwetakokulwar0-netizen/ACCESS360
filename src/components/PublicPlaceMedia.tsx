import React, { useEffect, useState } from 'react';
import { Language, Place } from '../types';
import {
  getBundledPlacePhotos,
  getPlaceIllustration,
  getPlacePhotoUrls,
} from '../data/placeFolders';
import { PlaceIllustration } from './PlaceIllustration';
import { CategoryIllustration } from './CategoryIllustration';
import { uiSimple } from '../i18n/uiSimple';

interface PublicPlaceThumbProps {
  place: Place;
  lang: Language;
  className?: string;
}

/**
 * Shows bundled real photos (/assets/aistudio/...) first (zero latency),
 * then checks /photos/<place-slug>/1.jpg (shared for all visitors),
 * then falls back to any user-uploaded IndexedDB photo / Demo Campus image,
 * then shows the custom editorial illustration labelled "Illustration",
 * and finally falls back to a category SVG illustration.
 */
export const PublicPlaceThumb: React.FC<PublicPlaceThumbProps> = ({
  place,
  lang,
  className = 'w-full h-full object-cover',
}) => {
  const bundled = getBundledPlacePhotos(place.id);
  const illustration = getPlaceIllustration(place.id);
  const firstPublicUrl = getPlacePhotoUrls(place.id)[0];
  const [publicState, setPublicState] = useState<'loading' | 'loaded' | 'missing'>('loading');

  useEffect(() => {
    if (bundled.length > 0) {
      setPublicState('missing');
      return;
    }
    setPublicState('loading');
    const img = new Image();
    img.onload = () => setPublicState('loaded');
    img.onerror = () => setPublicState('missing');
    img.src = firstPublicUrl;
  }, [firstPublicUrl, bundled.length]);

  if (bundled.length > 0) {
    return (
      <img
        src={bundled[0].url}
        alt={bundled[0].alt[lang]}
        referrerPolicy="no-referrer"
        className={className}
      />
    );
  }

  if (publicState === 'loaded') {
    return (
      <img
        src={firstPublicUrl}
        alt={place.name[lang]}
        referrerPolicy="no-referrer"
        className={className}
      />
    );
  }

  const uploadedPhoto = place.images[0];
  if (uploadedPhoto) {
    return (
      <div className="relative w-full h-full">
        <PlaceIllustration image={uploadedPhoto} lang={lang} className={className} />
        {uploadedPhoto.isIllustration && (
          <span className="absolute bottom-1.5 left-1.5 bg-slate-950/80 text-white text-[10px] font-medium rounded px-1.5 py-0.5 leading-none">
            {uiSimple[lang].illustrationLabel}
          </span>
        )}
      </div>
    );
  }

  if (illustration) {
    return (
      <div className="relative w-full h-full bg-slate-100 dark:bg-slate-800">
        <img
          src={illustration.url}
          alt={illustration.alt[lang]}
          referrerPolicy="no-referrer"
          className={className}
        />
        <span className="absolute bottom-1.5 left-1.5 bg-slate-950/80 text-white text-[10px] font-medium rounded px-1.5 py-0.5 leading-none">
          {uiSimple[lang].illustrationLabel}
        </span>
      </div>
    );
  }

  return (
    <CategoryIllustration
      category={place.category}
      lang={lang}
      compact
      className="w-full h-full"
    />
  );
};

interface PublicFolderGalleryProps {
  place: Place;
  lang: Language;
}

/**
 * Renders bundled shared photos from /assets/aistudio/, checks
 * public/photos/<place-slug>/1.jpg..3.jpg, and shows a labelled conceptual
 * illustration when no real photo exists yet.
 */
export const PublicFolderGallery: React.FC<PublicFolderGalleryProps> = ({
  place,
  lang,
}) => {
  const bundled = getBundledPlacePhotos(place.id);
  const illustration = getPlaceIllustration(place.id);
  const urls = getPlacePhotoUrls(place.id);
  const [validUrls, setValidUrls] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    const found: string[] = [];
    let checked = 0;

    urls.forEach((url) => {
      const img = new Image();
      img.onload = () => {
        if (!active) return;
        found.push(url);
        checked += 1;
        if (checked === urls.length) {
          setValidUrls(found.sort());
        }
      };
      img.onerror = () => {
        if (!active) return;
        checked += 1;
        if (checked === urls.length) {
          setValidUrls(found.sort());
        }
      };
      img.src = url;
    });

    return () => {
      active = false;
    };
  }, [place.id]);

  const showConceptual = bundled.length === 0 && validUrls.length === 0 && illustration;

  if (bundled.length === 0 && validUrls.length === 0 && !showConceptual) return null;

  return (
    <>
      {bundled.map((photo) => (
        <figure
          key={photo.url}
          className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800">
            <img
              src={photo.url}
              alt={photo.alt[lang]}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="p-3 text-xs text-slate-600 dark:text-slate-400">
            {photo.caption[lang]}
          </figcaption>
        </figure>
      ))}
      {validUrls.map((url, idx) => (
        <figure
          key={url}
          className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800">
            <img
              src={url}
              alt={`${place.name[lang]} — photo ${idx + 1}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="p-3 text-xs text-slate-600 dark:text-slate-400">
            {place.name[lang]} · {idx + 1}.jpg
          </figcaption>
        </figure>
      ))}
      {showConceptual && (
        <figure className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800">
            <img
              src={illustration.url}
              alt={illustration.alt[lang]}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-2 left-2 bg-slate-950/80 text-white text-[11px] font-medium rounded px-2 py-0.5 leading-none">
              {uiSimple[lang].illustrationLabel}
            </span>
          </div>
          <figcaption className="p-3 text-xs text-slate-600 dark:text-slate-400">
            {illustration.caption[lang]}
          </figcaption>
        </figure>
      )}
    </>
  );
};
