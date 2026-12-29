import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { Language, PlaceImage } from '../types';
import { IdbImage } from './IdbMedia';

interface PlaceIllustrationProps {
  image: PlaceImage;
  lang: Language;
  className?: string;
}

const MallSvg: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 640 480" role="img" aria-label={title} className="w-full h-full object-cover">
    <rect width="640" height="480" fill="#E2E8F0" />
    <rect width="640" height="310" fill="#DBEAFE" opacity="0.55" />
    {/* Soft clouds */}
    <ellipse cx="140" cy="80" rx="68" ry="22" fill="#FFFFFF" opacity="0.8" />
    <ellipse cx="510" cy="105" rx="74" ry="24" fill="#FFFFFF" opacity="0.8" />
    {/* Building silhouette */}
    <rect x="80" y="90" width="480" height="260" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
    <rect x="80" y="90" width="480" height="38" fill="#0F766E" />
    {/* Atrium glass */}
    <rect x="200" y="160" width="240" height="190" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
    <line x1="260" y1="160" x2="260" y2="350" stroke="#0F766E" strokeWidth="2" />
    <line x1="320" y1="160" x2="320" y2="350" stroke="#0F766E" strokeWidth="3" />
    <line x1="380" y1="160" x2="380" y2="350" stroke="#0F766E" strokeWidth="2" />
    <line x1="200" y1="225" x2="440" y2="225" stroke="#0F766E" strokeWidth="2" />
    {/* Side windows */}
    <rect x="112" y="168" width="60" height="72" rx="4" fill="#CBD5E1" />
    <rect x="468" y="168" width="60" height="72" rx="4" fill="#CBD5E1" />
    {/* Automatic entrance doors */}
    <rect x="268" y="275" width="104" height="75" fill="#115E59" />
    <rect x="274" y="280" width="44" height="70" fill="#99F6E4" opacity="0.65" />
    <rect x="322" y="280" width="44" height="70" fill="#99F6E4" opacity="0.65" />
    {/* Canopy */}
    <polygon points="165,260 475,260 495,280 145,280" fill="#1E293B" />
    {/* Plaza & tactile */}
    <rect y="350" width="640" height="130" fill="#CBD5E1" />
    <polygon points="0,480 640,480 640,350 0,350" fill="#E2E8F0" />
    <polygon points="300,350 340,350 385,480 255,480" fill="#F1F5F9" />
    <polygon points="314,350 326,350 338,480 302,480" fill="#FACC15" opacity="0.85" />
    {/* Trees */}
    <rect x="46" y="310" width="10" height="44" fill="#78350F" opacity="0.55" />
    <circle cx="51" cy="285" r="36" fill="#0F766E" opacity="0.72" />
    <rect x="584" y="310" width="10" height="44" fill="#78350F" opacity="0.55" />
    <circle cx="589" cy="285" r="36" fill="#14B8A6" opacity="0.65" />
  </svg>
);

const BankSvg: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 640 480" role="img" aria-label={title} className="w-full h-full object-cover">
    <rect width="640" height="480" fill="#E2E8F0" />
    <rect width="640" height="310" fill="#EFF6FF" />
    {/* Facade */}
    <polygon points="110,150 320,76 530,150" fill="#0F766E" />
    <rect x="120" y="150" width="400" height="196" fill="#F8FAFC" stroke="#64748B" strokeWidth="3" />
    {/* Columns */}
    <rect x="150" y="168" width="28" height="178" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
    <rect x="236" y="168" width="28" height="178" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
    <rect x="376" y="168" width="28" height="178" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
    <rect x="462" y="168" width="28" height="178" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
    {/* Door */}
    <rect x="284" y="232" width="72" height="114" fill="#334155" />
    <rect x="290" y="238" width="28" height="108" fill="#94A3B8" opacity="0.6" />
    <rect x="322" y="238" width="28" height="108" fill="#94A3B8" opacity="0.6" />
    {/* Side ATM Kiosk */}
    <rect x="520" y="220" width="84" height="126" rx="4" fill="#1E293B" />
    <rect x="536" y="242" width="52" height="36" rx="3" fill="#2DD4BF" />
    <rect x="536" y="290" width="52" height="14" rx="2" fill="#94A3B8" />
    {/* Forecourt */}
    <rect y="346" width="640" height="134" fill="#CBD5E1" />
    {/* Steep wedge ramp highlight */}
    <polygon points="274,346 366,346 410,415 230,415" fill="#F1F5F9" stroke="#B91C1C" strokeWidth="2.5" strokeDasharray="8 6" />
    <rect x="40" y="346" width="120" height="10" fill="#FACC15" opacity="0.7" />
  </svg>
);

const BusStandSvg: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 640 480" role="img" aria-label={title} className="w-full h-full object-cover">
    <rect width="640" height="480" fill="#E2E8F0" />
    <rect width="640" height="300" fill="#E0F2FE" opacity="0.6" />
    {/* Bus shelter canopy */}
    <polygon points="60,150 580,150 610,185 30,185" fill="#0F766E" />
    <rect x="85" y="185" width="14" height="165" fill="#334155" />
    <rect x="313" y="185" width="14" height="165" fill="#334155" />
    <rect x="541" y="185" width="14" height="165" fill="#334155" />
    {/* Digital LED route screen */}
    <rect x="200" y="198" width="240" height="44" rx="5" fill="#0F172A" />
    <rect x="218" y="212" width="90" height="6" rx="2" fill="#2DD4BF" />
    <rect x="218" y="224" width="150" height="6" rx="2" fill="#FACC15" />
    {/* Low-floor city bus silhouette */}
    <rect x="130" y="264" width="290" height="92" rx="14" fill="#F8FAFC" stroke="#0F766E" strokeWidth="3" />
    <rect x="148" y="280" width="60" height="38" rx="4" fill="#99F6E4" />
    <rect x="218" y="280" width="60" height="38" rx="4" fill="#99F6E4" />
    <rect x="288" y="280" width="60" height="38" rx="4" fill="#99F6E4" />
    <rect x="358" y="280" width="46" height="64" rx="3" fill="#115E59" />
    <circle cx="195" cy="356" r="22" fill="#1E293B" />
    <circle cx="195" cy="356" r="9" fill="#94A3B8" />
    <circle cx="348" cy="356" r="22" fill="#1E293B" />
    <circle cx="348" cy="356" r="9" fill="#94A3B8" />
    {/* Platform deck & tactile edge */}
    <rect y="356" width="640" height="124" fill="#CBD5E1" />
    <rect y="356" width="640" height="18" fill="#FACC15" />
    <line x1="0" y1="365" x2="640" y2="365" stroke="#B45309" strokeWidth="2" strokeDasharray="10 8" />
    {/* Bench */}
    <rect x="462" y="314" width="68" height="10" rx="3" fill="#78350F" opacity="0.7" />
    <rect x="468" y="324" width="8" height="28" fill="#334155" />
    <rect x="516" y="324" width="8" height="28" fill="#334155" />
  </svg>
);

export const PlaceIllustration: React.FC<PlaceIllustrationProps> = ({
  image,
  lang,
  className = 'w-full h-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (image.idbKey) {
    return <IdbImage idbKey={image.idbKey} alt={image.alt[lang]} className={className} />;
  }

  if (image.svgKind === 'mall') {
    return <MallSvg title={image.alt[lang]} />;
  }
  if (image.svgKind === 'bank') {
    return <BankSvg title={image.alt[lang]} />;
  }
  if (image.svgKind === 'bus_stand') {
    return <BusStandSvg title={image.alt[lang]} />;
  }

  if (image.url && !failed) {
    return (
      <img
        src={image.url}
        alt={image.alt[lang]}
        className={className}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 p-4 text-center">
      <Building2 className="w-8 h-8 mb-2 opacity-70" aria-hidden="true" />
      <span className="text-xs font-medium">{image.caption[lang]}</span>
    </div>
  );
};
