import { useState } from 'react';
import { Product } from '../types/shop';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

function StudioSilhouette({ product }: { product: Product }) {
  const c = product.accentHex;

  switch (product.visualType) {
    case 'laptop':
      return (
        <svg viewBox="0 0 240 180" className="w-4/5 h-4/5 drop-shadow-md" aria-hidden="true">
          <rect x="42" y="34" width="156" height="98" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
          <rect x="50" y="42" width="140" height="82" rx="4" fill={c} opacity="0.9" />
          <path d="M50 100 L190 62 L190 124 L50 124 Z" fill="#6D28D9" opacity="0.35" />
          <circle cx="120" cy="38" r="1.5" fill="#94A3B8" />
          <path d="M24 134 L216 134 L224 144 C224 147 220 149 216 149 L24 149 C20 149 16 147 16 144 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="98" y="137" width="44" height="4" rx="2" fill="#94A3B8" />
        </svg>
      );

    case 'smartwatch':
    case 'watch':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <rect x="102" y="16" width="36" height="38" rx="6" fill={c} />
          <rect x="102" y="126" width="36" height="38" rx="6" fill={c} />
          <rect x="88" y="46" width="64" height="88" rx="22" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
          <rect x="94" y="52" width="52" height="76" rx="16" fill="#0F172A" />
          <circle cx="120" cy="90" r="18" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeDasharray="86 28" />
          <line x1="120" y1="90" x2="120" y2="76" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="120" y1="90" x2="132" y2="96" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
          <rect x="152" y="76" width="5" height="16" rx="2" fill="#64748B" />
        </svg>
      );

    case 'camera':
      return (
        <svg viewBox="0 0 240 180" className="w-4/5 h-4/5 drop-shadow-md" aria-hidden="true">
          <path d="M44 60 L76 60 L88 44 L144 44 L156 60 L196 60 C202 60 206 64 206 70 L206 132 C206 138 202 142 196 142 L44 142 C38 142 34 138 34 132 L34 70 C34 64 38 60 44 60 Z" fill="#1E293B" />
          <rect x="44" y="52" width="22" height="8" rx="2" fill="#64748B" />
          <circle cx="124" cy="100" r="36" fill="#0F172A" stroke="#94A3B8" strokeWidth="4" />
          <circle cx="124" cy="100" r="24" fill={c} stroke="#475569" strokeWidth="2" />
          <circle cx="116" cy="92" r="8" fill="#A78BFA" opacity="0.35" />
          <circle cx="178" cy="76" r="4" fill="#EF4444" opacity="0.85" />
        </svg>
      );

    case 'keyboard':
      return (
        <svg viewBox="0 0 240 180" className="w-4/5 h-4/5 drop-shadow-md" aria-hidden="true">
          <rect x="26" y="58" width="188" height="74" rx="10" fill="#0F172A" stroke="#475569" strokeWidth="2" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={36 + col * 17}
                y={68 + row * 14}
                width={row === 3 && col === 3 ? 52 : 13}
                height="10"
                rx="2"
                fill={col === 0 || (row === 3 && col === 9) ? '#7C3AED' : row === 0 ? c : '#E2E8F0'}
                opacity={row === 3 && col > 3 && col < 7 ? 0 : 0.95}
              />
            ))
          )}
        </svg>
      );

    case 'blazer':
    case 'coat':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <path d="M84 32 L156 32 L190 58 L178 148 L152 148 L146 84 L146 154 L94 154 L94 84 L88 148 L62 148 L50 58 Z" fill={c} />
          <path d="M96 32 L120 76 L144 32 Z" fill="#F8FAFC" />
          <path d="M96 32 L114 82 L94 76 Z" fill="#334155" />
          <path d="M144 32 L126 82 L146 76 Z" fill="#334155" />
          <circle cx="120" cy="96" r="3" fill="#CBD5E1" />
          <circle cx="120" cy="116" r="3" fill="#CBD5E1" />
        </svg>
      );

    case 'shirt':
    case 'cardigan':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <path d="M88 32 L152 32 L188 60 L172 86 L156 76 L156 150 L84 150 L84 76 L68 86 L52 60 Z" fill={c} opacity="0.92" />
          <path d="M100 32 L120 58 L140 32" fill="none" stroke="#F8FAFC" strokeWidth="3" />
          <line x1="120" y1="58" x2="120" y2="148" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="120" cy="76" r="2.5" fill="#F8FAFC" />
          <circle cx="120" cy="98" r="2.5" fill="#F8FAFC" />
          <circle cx="120" cy="120" r="2.5" fill="#F8FAFC" />
        </svg>
      );

    case 'hoodie':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <path d="M92 28 C92 18 148 18 148 28 L158 42 L192 66 L176 98 L158 84 L158 152 L82 152 L82 84 L64 98 L48 66 L82 42 Z" fill={c} />
          <path d="M96 38 C108 54 132 54 144 38" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
          <path d="M94 114 L146 114 L152 142 L88 142 Z" fill="#1E1B4B" opacity="0.45" />
        </svg>
      );

    case 'trousers':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <path d="M80 28 L160 28 L168 154 L134 154 L120 82 L106 154 L72 154 Z" fill={c} />
          <rect x="80" y="28" width="80" height="10" fill="#0F172A" opacity="0.35" />
          <line x1="120" y1="38" x2="120" y2="78" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );

    case 'dress':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <path d="M96 28 L108 28 L112 50 C116 54 124 54 128 50 L132 28 L144 28 L152 74 L176 154 L64 154 L88 74 Z" fill={c} />
          <line x1="90" y1="74" x2="150" y2="74" stroke="#DDD6FE" strokeWidth="2.5" />
          <line x1="106" y1="84" x2="96" y2="152" stroke="#DDD6FE" strokeWidth="1" opacity="0.45" />
          <line x1="120" y1="84" x2="120" y2="152" stroke="#DDD6FE" strokeWidth="1" opacity="0.45" />
          <line x1="134" y1="84" x2="144" y2="152" stroke="#DDD6FE" strokeWidth="1" opacity="0.45" />
        </svg>
      );

    case 'sneaker':
    case 'boot':
    case 'loafer':
      return (
        <svg viewBox="0 0 240 180" className="w-4/5 h-4/5 drop-shadow-md" aria-hidden="true">
          <path d="M44 114 L48 76 C56 70 72 78 86 78 L112 54 C122 54 134 72 152 86 C172 94 198 96 202 114 L202 126 L44 126 Z" fill={c} />
          <path d="M42 124 L204 124 C206 134 200 138 190 138 L50 138 C42 138 40 132 42 124 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M98 70 L132 88" stroke="#A78BFA" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'serum':
    case 'cream':
    case 'sunscreen':
    case 'lipstick':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <rect x="86" y="64" width="68" height="86" rx="14" fill={c} opacity="0.88" />
          <rect x="94" y="76" width="52" height="58" rx="6" fill="#F8FAFC" opacity="0.9" />
          <rect x="104" y="42" width="32" height="22" rx="4" fill="#E2E8F0" />
          <rect x="112" y="24" width="16" height="20" rx="8" fill="#1E293B" />
          <line x1="104" y1="98" x2="136" y2="98" stroke={c} strokeWidth="2.5" />
          <line x1="108" y1="108" x2="132" y2="108" stroke="#94A3B8" strokeWidth="2" />
        </svg>
      );

    case 'espresso':
    case 'appliance':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <rect x="58" y="34" width="124" height="114" rx="12" fill={c} />
          <rect x="74" y="72" width="92" height="56" rx="6" fill="#E2E8F0" />
          <circle cx="120" cy="54" r="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <rect x="102" y="96" width="36" height="26" rx="4" fill="#475569" />
          <rect x="52" y="142" width="136" height="10" rx="4" fill="#94A3B8" />
        </svg>
      );

    case 'tableware':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <ellipse cx="112" cy="108" rx="62" ry="34" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="112" cy="104" rx="42" ry="20" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M148 72 L188 72 C188 94 178 106 168 106 C158 106 148 94 148 72 Z" fill={c} />
        </svg>
      );

    case 'lamp':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <path d="M68 68 L172 68 L154 34 L86 34 Z" fill={c} />
          <rect x="116" y="68" width="8" height="56" fill="#CBD5E1" />
          <rect x="88" y="124" width="64" height="26" rx="6" fill="#E7E5E4" stroke="#A8A29E" strokeWidth="2" />
          <polygon points="74,68 166,68 184,122 56,122" fill="#FDE68A" opacity="0.22" />
        </svg>
      );

    case 'yogamat':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <rect x="44" y="64" width="144" height="52" rx="26" fill={c} />
          <ellipse cx="182" cy="90" rx="18" ry="26" fill="#FDE68A" opacity="0.85" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="182" cy="90" rx="8" ry="12" fill="#78350F" opacity="0.4" />
        </svg>
      );

    case 'dumbbell':
      return (
        <svg viewBox="0 0 240 180" className="w-4/5 h-4/5 drop-shadow-md" aria-hidden="true">
          <rect x="82" y="84" width="76" height="12" rx="4" fill="#94A3B8" />
          <rect x="52" y="56" width="16" height="68" rx="6" fill={c} />
          <rect x="70" y="64" width="12" height="52" rx="4" fill="#334155" />
          <rect x="172" y="56" width="16" height="68" rx="6" fill={c} />
          <rect x="158" y="64" width="12" height="52" rx="4" fill="#334155" />
        </svg>
      );

    case 'bottle':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <rect x="92" y="48" width="56" height="104" rx="16" fill={c} />
          <rect x="102" y="28" width="36" height="20" rx="5" fill="#0F172A" />
          <rect x="100" y="78" width="40" height="44" rx="4" fill="#F8FAFC" opacity="0.18" />
        </svg>
      );

    case 'book':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <rect x="64" y="28" width="112" height="126" rx="6" fill={c} />
          <rect x="64" y="28" width="16" height="126" rx="3" fill="#0F172A" opacity="0.35" />
          <rect x="94" y="48" width="66" height="14" rx="2" fill="#F8FAFC" opacity="0.9" />
          <rect x="94" y="70" width="44" height="6" rx="2" fill="#DDD6FE" opacity="0.7" />
          <rect x="94" y="100" width="66" height="36" rx="4" fill="#F8FAFC" opacity="0.16" />
        </svg>
      );

    case 'backpack':
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <path d="M98 34 C98 20 142 20 142 34" fill="none" stroke="#0F172A" strokeWidth="6" />
          <rect x="70" y="40" width="100" height="112" rx="24" fill={c} />
          <rect x="86" y="88" width="68" height="48" rx="10" fill="#0F172A" opacity="0.3" />
          <line x1="94" y1="88" x2="146" y2="88" stroke="#CBD5E1" strokeWidth="2.5" />
        </svg>
      );

    case 'sunglasses':
      return (
        <svg viewBox="0 0 240 180" className="w-4/5 h-4/5 drop-shadow-md" aria-hidden="true">
          <rect x="34" y="64" width="72" height="50" rx="16" fill={c} stroke="#0F172A" strokeWidth="5" />
          <rect x="134" y="64" width="72" height="50" rx="16" fill={c} stroke="#0F172A" strokeWidth="5" />
          <path d="M106 82 C114 74 126 74 134 82" fill="none" stroke="#0F172A" strokeWidth="5" />
          <line x1="48" y1="76" x2="68" y2="102" stroke="#F8FAFC" strokeWidth="3" opacity="0.3" strokeLinecap="round" />
          <line x1="148" y1="76" x2="168" y2="102" stroke="#F8FAFC" strokeWidth="3" opacity="0.3" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 240 180" className="w-3/4 h-3/4 drop-shadow-md" aria-hidden="true">
          <circle cx="120" cy="90" r="52" fill={c} opacity="0.9" />
          <circle cx="120" cy="90" r="28" fill="#F8FAFC" opacity="0.2" />
        </svg>
      );
  }
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-slate-100/90 to-slate-200/70 ${className}`}
    >
      <div
        className="absolute inset-x-8 bottom-3 h-4 rounded-full bg-slate-900/10 blur-md"
        aria-hidden="true"
      />
      <StudioSilhouette product={product} />
    </div>
  );
}
