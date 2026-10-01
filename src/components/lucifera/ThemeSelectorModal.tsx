import React from 'react';
import { useTerminalStore, THEME_VARIANTS } from '../../store/useTerminalStore';
import { ThemeVariantId } from '../../types/terminal';
import { Palette, Check, Sparkles, X } from 'lucide-react';

export const ThemeSelectorModal: React.FC = () => {
  const { isThemeModalOpen, setThemeModalOpen, activeTheme, setTheme } = useTerminalStore();

  if (!isThemeModalOpen) return null;

  const themes = Object.values(THEME_VARIANTS);

  const handleSelect = (id: ThemeVariantId) => {
    setTheme(id);
    // Optional close or keep open so they can sample variations
  };

  return (
    <div
      id="theme-selector-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={() => setThemeModalOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-white/15 bg-[#0a0a0a] p-6 text-[#d4d4d8] shadow-2xl"
        onClick={e => e.stopPropagation()}
        style={{
          boxShadow: '0 0 50px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,255,255,0.02)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded border border-white/10 bg-white/5 p-2 text-white">
              <Palette className="h-4 w-4 text-orange-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-orange-400 font-semibold">
                <span>AESTHETIC MATRIX ENGINE // REALM VARIATIONS</span>
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
                Select Temple Visual Frequency
              </h2>
            </div>
          </div>
          <button
            onClick={() => setThemeModalOpen(false)}
            className="rounded border border-white/10 bg-white/5 p-1.5 text-white/50 hover:border-white/20 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs text-white/60">
          Realign the occult terminal canvas, quantum particle emissions, and chromatic sigils into distinct elemental frequencies.
        </p>

        {/* Theme Cards Grid */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[60vh] overflow-y-auto pr-1">
          {themes.map(th => {
            const isSelected = activeTheme === th.id;
            return (
              <div
                key={th.id}
                onClick={() => handleSelect(th.id)}
                className={`group relative cursor-pointer rounded-lg border p-4 transition-all ${
                  isSelected
                    ? 'border-white/40 bg-white/10 shadow-lg'
                    : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/[0.08]'
                }`}
                style={{
                  borderColor: isSelected ? th.accentColor : undefined,
                  boxShadow: isSelected ? `0 0 20px ${th.accentBg}` : undefined,
                }}
              >
                {/* Visual Swatch Strip */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-4 w-12 rounded-sm bg-gradient-to-r ${th.swatchGradient} border border-white/20`}
                    />
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border"
                      style={{
                        color: th.accentColor,
                        borderColor: th.accentBorder,
                        backgroundColor: th.accentBg,
                      }}
                    >
                      {th.elementTheme}
                    </span>
                  </div>

                  {isSelected ? (
                    <div
                      className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded"
                      style={{
                        color: '#000000',
                        backgroundColor: th.accentColor,
                      }}
                    >
                      <Check className="h-3 w-3" /> ACTIVE
                    </div>
                  ) : (
                    <span className="text-[10px] font-mono text-white/40 group-hover:text-white/80 transition-colors">
                      ACTIVATE ➔
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-sm font-bold text-white flex items-center gap-1.5">
                  <span>{th.name}</span>
                </h3>
                <p className="mt-1 text-xs text-white/50 line-clamp-1">{th.tagline}</p>

                {/* Color Palette Indicators */}
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: th.canvasBg, border: '1px solid rgba(255,255,255,0.2)' }} />
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: th.cardBg, border: '1px solid rgba(255,255,255,0.2)' }} />
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: th.accentColor }} />
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: th.accentSecondary }} />
                  </div>
                  <span className="uppercase">{th.id.replace('_', ' ')}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 text-xs font-mono text-white/50">
            <Sparkles className="h-3.5 w-3.5 text-orange-400" />
            <span>Instant GPU Shading & Canvas Harmonization</span>
          </div>

          <button
            onClick={() => setThemeModalOpen(false)}
            className="w-full sm:w-auto rounded bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
          >
            CONFIRM FREQUENCY
          </button>
        </div>
      </div>
    </div>
  );
};
