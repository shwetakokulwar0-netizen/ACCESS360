import React from 'react';
import { Language, PlaceCategory } from '../types';
import { uiSimple } from '../i18n/uiSimple';

interface CategoryIllustrationProps {
  category: PlaceCategory;
  lang: Language;
  className?: string;
  compact?: boolean;
  showLabel?: boolean;
}

export const CategoryIllustration: React.FC<CategoryIllustrationProps> = ({
  category,
  lang,
  className = 'w-full h-full',
  compact = false,
  showLabel = true,
}) => {
  const label = uiSimple[lang].illustrationLabel;

  const renderSvg = () => {
    switch (category) {
      case 'transport':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full object-cover" aria-hidden="true">
            <rect width="240" height="160" fill="#E0F2FE" />
            <circle cx="196" cy="34" r="18" fill="#FDE68A" />
            <path d="M0 120 Q60 106 120 120 T240 120 L240 160 L0 160 Z" fill="#BAE6FD" />
            <rect x="24" y="48" width="192" height="18" rx="6" fill="#0F766E" />
            <rect x="44" y="66" width="8" height="58" fill="#334155" />
            <rect x="188" y="66" width="8" height="58" fill="#334155" />
            <rect x="64" y="76" width="112" height="44" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
            <rect x="76" y="86" width="24" height="18" rx="3" fill="#7DD3FC" />
            <rect x="108" y="86" width="24" height="18" rx="3" fill="#7DD3FC" />
            <rect x="140" y="86" width="24" height="28" rx="3" fill="#0F766E" />
            <circle cx="88" cy="122" r="9" fill="#1E293B" />
            <circle cx="152" cy="122" r="9" fill="#1E293B" />
            <rect x="0" y="130" width="240" height="30" fill="#CBD5E1" />
            <rect x="0" y="130" width="240" height="8" fill="#FACC15" />
          </svg>
        );
      case 'college':
      case 'demo':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full object-cover" aria-hidden="true">
            <rect width="240" height="160" fill="#ECFDF5" />
            <circle cx="42" cy="34" r="16" fill="#FCD34D" />
            <polygon points="120,26 42,64 198,64" fill="#0F766E" />
            <rect x="52" y="64" width="136" height="68" rx="4" fill="#FFFFFF" stroke="#0D9488" strokeWidth="3" />
            <rect x="70" y="78" width="20" height="24" rx="3" fill="#99F6E4" />
            <rect x="150" y="78" width="20" height="24" rx="3" fill="#99F6E4" />
            <rect x="106" y="82" width="28" height="50" rx="3" fill="#115E59" />
            <polygon points="102,132 138,132 162,150 78,150" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
            <circle cx="30" cy="108" r="22" fill="#10B981" />
            <rect x="26" y="122" width="8" height="22" fill="#78350F" />
            <circle cx="212" cy="108" r="22" fill="#34D399" />
            <rect x="208" y="122" width="8" height="22" fill="#78350F" />
            <rect x="0" y="132" width="240" height="28" fill="#D1FAE5" />
          </svg>
        );
      case 'school':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full object-cover" aria-hidden="true">
            <rect width="240" height="160" fill="#FEF3C7" />
            <circle cx="198" cy="30" r="16" fill="#F59E0B" />
            <rect x="118" y="20" width="4" height="32" fill="#475569" />
            <polygon points="122,22 152,29 122,36" fill="#EF4444" />
            <rect x="46" y="52" width="148" height="78" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
            <rect x="46" y="52" width="148" height="18" rx="6" fill="#EA580C" />
            <rect x="66" y="82" width="24" height="22" rx="3" fill="#BAE6FD" />
            <rect x="150" y="82" width="24" height="22" rx="3" fill="#BAE6FD" />
            <rect x="104" y="86" width="32" height="44" rx="4" fill="#0F766E" />
            <rect x="0" y="130" width="240" height="30" fill="#A7F3D0" />
            <rect x="96" y="130" width="48" height="30" fill="#FDE68A" />
          </svg>
        );
      case 'religious':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full object-cover" aria-hidden="true">
            <rect width="240" height="160" fill="#FFEDD5" />
            <circle cx="120" cy="48" r="36" fill="#FED7AA" />
            <path d="M90 76 Q120 26 150 76 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
            <rect x="118" y="26" width="4" height="16" fill="#B45309" />
            <rect x="52" y="76" width="136" height="58" rx="4" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
            <path d="M100 134 L100 100 Q120 82 140 100 L140 134 Z" fill="#0EA5E9" />
            <circle cx="68" cy="64" r="10" fill="#F59E0B" />
            <circle cx="172" cy="64" r="10" fill="#F59E0B" />
            <rect x="58" y="64" width="20" height="12" fill="#FFFFFF" />
            <rect x="162" y="64" width="20" height="12" fill="#FFFFFF" />
            <rect x="0" y="134" width="240" height="26" fill="#FDBA74" />
          </svg>
        );
      case 'shopping':
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full object-cover" aria-hidden="true">
            <rect width="240" height="160" fill="#EDE9FE" />
            <rect x="38" y="42" width="164" height="90" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3" />
            <rect x="38" y="42" width="164" height="22" rx="6" fill="#6D28D9" />
            <rect x="56" y="76" width="38" height="32" rx="4" fill="#C4B5FD" />
            <rect x="146" y="76" width="38" height="32" rx="4" fill="#C4B5FD" />
            <rect x="104" y="78" width="32" height="54" rx="3" fill="#0F766E" />
            <rect x="108" y="82" width="11" height="46" fill="#99F6E4" />
            <rect x="121" y="82" width="11" height="46" fill="#99F6E4" />
            <circle cx="182" cy="30" r="10" fill="#F472B6" />
            <rect x="0" y="132" width="240" height="28" fill="#DDD6FE" />
            <rect x="114" y="132" width="12" height="28" fill="#FACC15" />
          </svg>
        );
      case 'public_service':
      default:
        return (
          <svg viewBox="0 0 240 160" className="w-full h-full object-cover" aria-hidden="true">
            <rect width="240" height="160" fill="#DBEAFE" />
            <rect x="44" y="42" width="152" height="90" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
            <rect x="106" y="26" width="28" height="28" rx="6" fill="#DC2626" />
            <rect x="117" y="31" width="6" height="18" fill="#FFFFFF" />
            <rect x="111" y="37" width="18" height="6" fill="#FFFFFF" />
            <rect x="64" y="68" width="22" height="22" rx="3" fill="#93C5FD" />
            <rect x="154" y="68" width="22" height="22" rx="3" fill="#93C5FD" />
            <rect x="102" y="82" width="36" height="50" rx="4" fill="#1E40AF" />
            <rect x="0" y="132" width="240" height="28" fill="#BFDBFE" />
            <rect x="88" y="132" width="64" height="8" fill="#FACC15" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      role="img"
      aria-label={`${label}: ${category}`}
    >
      {renderSvg()}
      {showLabel && (
        <span
          className={`absolute bottom-1.5 left-1.5 bg-slate-950/75 text-white font-medium rounded px-1.5 py-0.5 leading-none ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
};
