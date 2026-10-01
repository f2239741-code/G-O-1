import React, { useState } from 'react';
import { TarotCard } from '../../types/oracle';
import { Sparkles, Eye, Info, RotateCw, Flame } from 'lucide-react';

interface TarotCardDisplayProps {
  card: TarotCard;
  isReversed?: boolean;
  revealed?: boolean;
  onFlip?: () => void;
  positionLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export const TarotCardDisplay: React.FC<TarotCardDisplayProps> = ({
  card,
  isReversed = false,
  revealed = true,
  onFlip,
  positionLabel,
  size = 'md',
  interactive = true,
}) => {
  const [showModal, setShowModal] = useState(false);

  const sizeClasses = {
    sm: 'w-28 h-44 text-xs',
    md: 'w-44 h-72 text-sm',
    lg: 'w-56 h-88 text-base',
  }[size];

  const elementIcons: Record<string, string> = {
    fire: '🔥',
    water: '💧',
    air: '💨',
    earth: '🌿',
    ether: '✨',
  };

  return (
    <>
      <div className="flex flex-col items-center">
        {positionLabel && (
          <div className="mb-2 inline-flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono tracking-wide text-orange-400">
            <Sparkles className="h-3 w-3 text-orange-400" />
            <span>{positionLabel}</span>
          </div>
        )}

        <div
          id={`tarot-card-${card.id}`}
          onClick={() => {
            if (interactive && !revealed && onFlip) {
              onFlip();
            } else if (revealed) {
              setShowModal(true);
            }
          }}
          className={`group relative cursor-pointer select-none perspective-1000 ${sizeClasses} transition-transform duration-300 hover:scale-105`}
        >
          {/* Card Container with 3D Flip */}
          <div
            className={`relative h-full w-full rounded-xl transition-all duration-700 transform-style-3d ${
              revealed ? 'rotate-y-0 shadow-[0_0_15px_rgba(249,115,22,0.15)]' : 'rotate-y-180 hover:shadow-[0_0_15px_rgba(249,115,22,0.25)]'
            }`}
          >
            {/* FRONT OF CARD (Revealed) */}
            <div
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-orange-500/30 bg-linear-to-b from-[#171717] via-[#0a0a0a] to-black p-3.5 text-[#d4d4d8] shadow-2xl backface-hidden ${
                isReversed ? 'rotate-180' : ''
              }`}
              style={{
                boxShadow: `0 0 20px rgba(249, 115, 22, 0.15), inset 0 0 16px rgba(0,0,0,0.85)`,
              }}
            >
              {/* Corner Runic Ornaments */}
              <div className="flex items-center justify-between border-b border-white/10 pb-1 text-xs">
                <span className="font-mono font-bold text-orange-400">
                  {card.arcana === 'major' ? `No. ${card.number}` : card.number}
                </span>
                <span className="font-mono text-white/80">{card.sigilRune}</span>
                <span className="text-xs" title={`Element: ${card.element}`}>
                  {elementIcons[card.element] || '✦'}
                </span>
              </div>

              {/* Card Center Artwork Archetype Representation */}
              <div className="relative my-2 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-radial from-orange-500/10 via-[#0a0a0a] to-black p-2 text-center">
                {/* Holographic light sweep effect */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div
                  className="mb-1 flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/40 bg-black/80 shadow-inner"
                  style={{ borderColor: card.glowColor || '#f97316' }}
                >
                  <span className="font-mono text-2xl font-black text-orange-300">{card.sigilRune}</span>
                </div>

                <div className="mt-1 font-serif text-sm font-bold tracking-wider text-white">
                  {card.name}
                </div>
                <div className="text-[10px] font-mono italic text-orange-400/80">
                  {card.latinName}
                </div>
                <div className="mt-1 line-clamp-1 rounded bg-white/5 border border-white/5 px-1.5 py-0.5 text-[10px] font-mono text-white/80">
                  {card.cyberpunkArchetype}
                </div>
              </div>

              {/* Card Bottom: Keywords & Astrological Key */}
              <div className="border-t border-white/10 pt-1">
                <div className="flex items-center justify-between text-[10px] text-white/50">
                  <span className="truncate font-mono">{card.astrology}</span>
                  {isReversed && (
                    <span className="flex items-center gap-0.5 font-bold text-red-400 font-mono">
                      <RotateCw className="h-2.5 w-2.5" /> Shadow
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* BACK OF CARD (Hidden / Sacred Matrix) */}
            <div
              className="absolute inset-0 flex rotate-y-180 flex-col items-center justify-center rounded-xl border border-orange-500/30 bg-linear-to-b from-[#141414] via-[#0a0a0a] to-black p-3 shadow-2xl backface-hidden"
              style={{
                boxShadow: '0 0 20px rgba(249, 115, 22, 0.15), inset 0 0 14px rgba(0,0,0,0.9)',
              }}
            >
              <div className="flex h-full w-full flex-col items-center justify-between rounded-lg border border-white/10 p-2">
                <div className="text-center font-mono text-[10px] tracking-widest text-orange-500 font-semibold">
                  GUARDIAN_ORACLE
                </div>

                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-orange-500/40 bg-orange-950/20">
                  <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-orange-500/30" />
                  <span className="font-mono text-xl text-orange-400">⍟</span>
                </div>

                <div className="text-center font-mono text-[9px] text-white/50">
                  CLICK TO REVEAL
                </div>
              </div>
            </div>
          </div>
        </div>

        {revealed && (
          <button
            onClick={() => setShowModal(true)}
            className="mt-1.5 flex items-center gap-1 text-[11px] font-mono text-white/50 hover:text-orange-400 transition-colors"
          >
            <Eye className="h-3 w-3" />
            <span>Inspect Arcana</span>
          </button>
        )}
      </div>

      {/* Modal Dialog with Full Arcana Lore */}
      {showModal && (
        <div
          id={`modal-card-${card.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-xl border border-white/10 bg-[#0a0a0a] p-6 text-[#d4d4d8] shadow-2xl"
            onClick={e => e.stopPropagation()}
            style={{
              boxShadow: `0 0 35px rgba(249, 115, 22, 0.2)`,
            }}
          >
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-orange-400">
                  <span>Arcana {card.number}</span>
                  <span>•</span>
                  <span>{card.sigilRune} {card.latinName}</span>
                </div>
                <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                  {card.name} {isReversed ? '(Reversed / Shadow)' : '(Upright / Light)'}
                </h3>
                <div className="text-xs text-white/70 font-mono">
                  Archetype: <span className="font-semibold text-orange-300">{card.cyberpunkArchetype}</span>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-sm font-mono text-white/60 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm max-h-[65vh] overflow-y-auto pr-2">
              <div className="rounded border border-white/10 bg-white/5 p-3">
                <div className="font-mono text-xs font-semibold text-orange-400 flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5" /> Sacred Core Meaning
                </div>
                <p className="mt-1 text-white/80 leading-relaxed text-xs">
                  {card.sacredMeaning}
                </p>
              </div>

              <div className="rounded border border-white/10 bg-white/5 p-3">
                <div className="font-mono text-xs font-semibold text-white/90 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5 text-orange-400" /> Cyber Mythos & Lore
                </div>
                <p className="mt-1 text-white/80 leading-relaxed text-xs">
                  {card.cyberMythos}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded border border-white/10 bg-white/5 p-2.5">
                  <div className="font-mono font-semibold text-orange-400">✦ Luminous Keys (Upright)</div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {card.keywordsUpright.map((kw, i) => (
                      <span key={i} className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded border border-white/10 bg-white/5 p-2.5">
                  <div className="font-mono font-semibold text-red-400">⚡ Shadow Keys (Reversed)</div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {card.keywordsReversed.map((kw, i) => (
                      <span key={i} className="rounded bg-red-950/40 border border-red-500/20 px-1.5 py-0.5 text-[10px] text-red-300">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded border border-white/10 bg-white/5 p-2.5 text-xs text-white/50 flex justify-between items-center font-mono">
                <span>Astrology: <strong className="text-white">{card.astrology}</strong></span>
                <span>Element: <strong className="text-white capitalize">{card.element}</strong></span>
                {card.hebrewLetter && <span>Letter: <strong className="text-white">{card.hebrewLetter}</strong></span>}
              </div>
            </div>

            <div className="mt-5 flex justify-end border-t border-white/10 pt-3">
              <button
                onClick={() => setShowModal(false)}
                className="rounded bg-orange-600 px-4 py-1.5 text-xs font-mono font-bold text-black uppercase tracking-wider hover:bg-orange-500 transition-colors"
              >
                Close Arcana
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
