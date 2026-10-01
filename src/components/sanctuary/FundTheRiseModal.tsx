import React, { useState } from 'react';
import { useTerminalStore } from '../../store/useTerminalStore';
import {
  Flame,
  Zap,
  X,
  BookOpen,
  Heart,
  Share2,
  Check,
  ExternalLink,
  Shield,
  Sparkles,
} from 'lucide-react';
import { PUBLISHED_BOOKS } from '../../data/publishedBooks';

interface FundTheRiseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FundTheRiseModal: React.FC<FundTheRiseModalProps> = ({ isOpen, onClose }) => {
  const { setActiveView } = useTerminalStore();
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const handleCopyShareLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleGoToBooks = () => {
    setActiveView('sanctuary');
    onClose();
    setTimeout(() => {
      const el = document.getElementById('published-works-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div
      id="fund-the-rise-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-amber-500/40 bg-zinc-950 p-5 sm:p-7 text-zinc-100 shadow-2xl relative my-6 max-h-[90vh] overflow-y-auto scrollbar-none"
        onClick={e => e.stopPropagation()}
        style={{
          boxShadow: '0 0 55px rgba(245, 158, 11, 0.22)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5 font-serif text-lg sm:text-xl font-bold text-amber-200">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <span>FUND THE RISE</span>
              <span className="block text-[10px] font-mono font-normal text-amber-400/70 tracking-widest uppercase">
                Sovereign Stewardship & Continued Development
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1 text-zinc-500 hover:text-zinc-200 cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Vision Statement */}
        <div className="mt-5 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-zinc-900 to-zinc-950 p-4 text-xs sm:text-sm text-zinc-200 font-mono leading-relaxed">
          <p className="font-serif italic text-base text-amber-200 mb-2">
            &ldquo;Guardian Oracle is offered freely to every seeker.&rdquo;
          </p>
          <p className="text-zinc-300 text-xs">
            If this sanctuary, the philosophical writings, the audio harmonics, or the survival architecture give you something meaningful to carry forward into your own life, you may help sustain its continued independent creation.
          </p>
        </div>

        {/* Three Transparent Support Paths */}
        <div className="mt-6 space-y-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-2">
            <Shield className="h-3.5 w-3.5" />
            <span>Pathways of Support</span>
          </h3>

          {/* Path 1: Published Works */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 transition-all hover:border-amber-500/30">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0 mt-0.5">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">
                    1. Explore Published Books by Kenneth Cripps
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Directly support the author by reading the foundational esoteric and sci-fi canons that power this sanctuary—including <em>Liber Ignis - The Resistance</em>, <em>Lucifera’s Walk</em>, <em>The Passenger</em>, and <em>Starting Over at 50</em>.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3 pl-11 flex flex-wrap items-center gap-2">
              <button
                onClick={handleGoToBooks}
                className="flex items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-1.5 text-xs font-mono font-bold text-amber-300 transition-all cursor-pointer"
              >
                <span>VIEW 7 PUBLISHED CANONS</span>
                <span className="text-xs">➔</span>
              </button>
              <a
                href="https://www.amazon.com/stores/author/B0HDK8RCVD?ingress=0&visitId=5d01f6f7-921d-46a9-8310-3bbfa0bdd352"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-1.5 text-xs font-mono font-semibold text-amber-300 transition-all cursor-pointer"
                title="Official Amazon Author Page: Kenneth Cripps"
              >
                <span>AMAZON AUTHOR PAGE</span>
                <ExternalLink className="h-3 w-3 text-amber-400" />
              </a>
              <a
                href="https://www.amazon.com/dp/B0HK79LV44"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-xs font-mono font-semibold text-zinc-200 transition-all cursor-pointer"
                title="Featured Book: Liber Ignis (Amazon Store)"
              >
                <span>FEATURED BOOK (LIBER IGNIS)</span>
                <ExternalLink className="h-3 w-3 text-amber-400" />
              </a>
            </div>
          </div>

          {/* Path 2: Voluntary Direct Patronage (Placeholder) */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 transition-all hover:border-zinc-700">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-zinc-800 text-zinc-400 border border-zinc-700 shrink-0 mt-0.5">
                <Heart className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-sm font-bold text-white">
                    2. Voluntary Direct Patronage
                  </h4>
                  <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-300">
                    Coming Soon
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  A verified voluntary contribution gateway will be established here prior to public crowdfunding campaigns. No paywalls or mandatory fees will ever be required for sanctuary access.
                </p>
                <div className="mt-3">
                  <div className="inline-flex items-center gap-2 rounded border border-zinc-800 bg-black/40 px-3 py-1.5 text-xs font-mono text-zinc-500">
                    <Sparkles className="h-3 w-3 text-zinc-600" />
                    <span>Patronage gateway link will be announced</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Path 3: Share the Sanctuary */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 transition-all hover:border-zinc-700">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-zinc-800 text-zinc-400 border border-zinc-700 shrink-0 mt-0.5">
                <Share2 className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-sm font-bold text-white">
                  3. Share Guardian Oracle
                </h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Introduce kindred seekers to the sanctuary, the 93Hz / Solfeggio sound baths, and the open-source FLAMEWORK Codex. Word-of-mouth is the most sacred form of circulation.
                </p>
                <div className="mt-3">
                  <button
                    onClick={handleCopyShareLink}
                    className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-xs font-mono font-semibold text-zinc-200 transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">SANCTUARY LINK COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5 text-zinc-400" />
                        <span>COPY SANCTUARY LINK</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Acknowledgement */}
        <div className="mt-6 pt-4 border-t border-zinc-800 text-center font-mono text-[11px] text-zinc-500">
          <span>GUARDIAN ORACLE // SOVEREIGN & UNENCUMBERED // 93 / 93</span>
        </div>
      </div>
    </div>
  );
};
