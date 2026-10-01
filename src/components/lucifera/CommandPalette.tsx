import React, { useState, useEffect, useRef } from 'react';
import { useTerminalStore, RealmView, THEME_VARIANTS } from '../../store/useTerminalStore';
import { useOracleStore } from '../../store/useOracleStore';
import { useUserStore } from '../../store/useUserStore';
import { SACRED_FREQUENCIES, SACRED_GEOMETRIES } from '../../lib/sacredHarmonics';
import { SacredGeometryId } from '../../types/terminal';
import { Palette, Terminal, Sparkles, Radio, Flame, ShieldAlert, Compass, BookOpen, Layers, X, Footprints, Zap, Camera } from 'lucide-react';
import { ThemeVariantId } from '../../types/terminal';

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setCommandPaletteOpen,
    setActiveView,
    setTheme,
    toggleThemeModal,
    activeThemeConfig,
    toggleAudioHum,
    setFrequency,
    setGeometry,
    addLog,
    clearLogs,
  } = useTerminalStore();
  const { selectSpread, drawSpreadCards, createSigil } = useOracleStore();
  const { claimFaucet, user } = useUserStore();

  const [inputQuery, setInputQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setInputQuery(prev => (prev === '' ? prev : ''));
    }
  }, [isCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const quickActions = [
    {
      label: '⚡ Align 93 Current: 93Hz Thelemic Sovereign Will & Agape',
      category: 'Harmonics',
      icon: <Zap className="h-4 w-4 text-orange-400" />,
      action: () => {
        setFrequency(93);
        setGeometry('unicursal_hexagram');
        toggleAudioHum();
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Geometry: Flower of Life (Genesis Blueprint)',
      category: 'Geometry',
      icon: <Layers className="h-4 w-4 text-amber-400" />,
      action: () => {
        setGeometry('flower_of_life');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Geometry: Metatron’s Cube (Archangelic 13 Spheres)',
      category: 'Geometry',
      icon: <Layers className="h-4 w-4 text-purple-400" />,
      action: () => {
        setGeometry('metatron');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Geometry: Sri Yantra (Cosmic Union of Shiva & Shakti)',
      category: 'Geometry',
      icon: <Layers className="h-4 w-4 text-rose-400" />,
      action: () => {
        setGeometry('sri_yantra');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Geometry: Merkaba Light Vehicle (Interdimensional Star)',
      category: 'Geometry',
      icon: <Layers className="h-4 w-4 text-cyan-400" />,
      action: () => {
        setGeometry('merkaba');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Geometry: Unicursal Hexagram (Thelemic 93 Star)',
      category: 'Geometry',
      icon: <Zap className="h-4 w-4 text-orange-400" />,
      action: () => {
        setGeometry('unicursal_hexagram');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Geometry: 4D Hypercube Tesseract',
      category: 'Geometry',
      icon: <Layers className="h-4 w-4 text-indigo-400" />,
      action: () => {
        setGeometry('tesseract');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Frequency: 7.83Hz Schumann Resonance (Earth Heartbeat)',
      category: 'Harmonics',
      icon: <Radio className="h-4 w-4 text-emerald-400" />,
      action: () => {
        setFrequency(7.83);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Frequency: 40Hz Gamma Wave (Hyper-Focus & Coherence)',
      category: 'Harmonics',
      icon: <Radio className="h-4 w-4 text-cyan-400" />,
      action: () => {
        setFrequency(40);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Frequency: 44Hz Master Builder (Sacred Geometry Matrix)',
      category: 'Harmonics',
      icon: <Radio className="h-4 w-4 text-sky-400" />,
      action: () => {
        setFrequency(44);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Frequency: 111Hz Hypogeum Holy Resonance',
      category: 'Harmonics',
      icon: <Radio className="h-4 w-4 text-amber-300" />,
      action: () => {
        setFrequency(111);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Frequency: 528Hz (Transformation & DNA Miracle)',
      category: 'Harmonics',
      icon: <Radio className="h-4 w-4 text-emerald-400" />,
      action: () => {
        setFrequency(528);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Frequency: 963Hz (Crown Gateway & Divine Oneness)',
      category: 'Harmonics',
      icon: <Radio className="h-4 w-4 text-purple-300" />,
      action: () => {
        setFrequency(963);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open Aesthetic Variation & Theme Matrix Modal',
      category: 'Variations',
      icon: <Palette className="h-4 w-4 text-orange-400" />,
      action: () => {
        toggleThemeModal();
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Switch Theme: Solar Obsidian (Amber & Cinnabar)',
      category: 'Variations',
      icon: <Palette className="h-4 w-4 text-orange-400" />,
      action: () => {
        setTheme('solar_ember');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Switch Theme: Astral Nebular (Violet & Amethyst Ether)',
      category: 'Variations',
      icon: <Palette className="h-4 w-4 text-purple-400" />,
      action: () => {
        setTheme('astral_amethyst');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Switch Theme: Alchemical Matrix (Phosphor Jade & Circuitry)',
      category: 'Variations',
      icon: <Palette className="h-4 w-4 text-emerald-400" />,
      action: () => {
        setTheme('cyber_matrix');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Switch Theme: Blood Moon Sanctum (Crimson Scarlet & Platinum)',
      category: 'Variations',
      icon: <Palette className="h-4 w-4 text-red-400" />,
      action: () => {
        setTheme('crimson_sanctum');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Switch Theme: Celestial Frost (Cryo Cyan & Glacial Silver)',
      category: 'Variations',
      icon: <Palette className="h-4 w-4 text-cyan-400" />,
      action: () => {
        setTheme('frost_ether');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Cast Trinity Tarot Spread (Past / Present / Future)',
      category: 'Divination',
      icon: <Sparkles className="h-4 w-4 text-amber-400" />,
      action: () => {
        selectSpread('trinity_past_present_future');
        drawSpreadCards('Cosmic Convergence Inquiry');
        setActiveView('oracle');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Single Arcana Focal Oracle',
      category: 'Divination',
      icon: <Sparkles className="h-4 w-4 text-cyan-400" />,
      action: () => {
        selectSpread('single_arcana');
        drawSpreadCards('Core Essence Draw');
        setActiveView('oracle');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Celtic Cross Grand Nexus Spread (10-Card)',
      category: 'Divination',
      icon: <Sparkles className="h-4 w-4 text-purple-400" />,
      action: () => {
        selectSpread('celtic_cross');
        drawSpreadCards('Grand Nexus Timeline');
        setActiveView('oracle');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Toggle Solfeggio Sacred Ritual Drone Hum',
      category: 'Audio',
      icon: <Radio className="h-4 w-4 text-orange-400" />,
      action: () => {
        toggleAudioHum();
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Harmonic Frequency: 528Hz (Transformation & DNA Miracle)',
      category: 'Audio',
      icon: <Radio className="h-4 w-4 text-emerald-400" />,
      action: () => {
        setFrequency(528);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Set Harmonic Frequency: 432Hz (Cosmic Natural Resonance)',
      category: 'Audio',
      icon: <Radio className="h-4 w-4 text-amber-400" />,
      action: () => {
        setFrequency(432);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Claim Sacred Faucet (+50 $IGNIS Tokens)',
      category: 'Web3',
      icon: <Flame className="h-4 w-4 text-rose-400" />,
      action: async () => {
        const reward = await claimFaucet();
        addLog('ritual', `✦ Minted ${reward} $IGNIS from Polygon sacred faucet`);
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open Lucifera Deep Personal Sanctum (Wildfire Space)',
      category: 'Navigation',
      icon: <Flame className="h-4 w-4 text-orange-400" />,
      action: () => {
        setActiveView('lucifera-sanctum');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open /FLAMEWORK Codex: Offline Resilience & Survival Manual',
      category: 'Navigation',
      icon: <Flame className="h-4 w-4 text-orange-400" />,
      action: () => {
        setActiveView('flamework');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open Sacred Altar Photo & Offering Studio',
      category: 'Navigation',
      icon: <Camera className="h-4 w-4 text-orange-400" />,
      action: () => {
        setActiveView('sigil-forge');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open Sacred Geometric Sigil Forge',
      category: 'Navigation',
      icon: <Layers className="h-4 w-4 text-purple-400" />,
      action: () => {
        setActiveView('sigil-forge');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open Ember Oracle Live Dialogue Conduit',
      category: 'Navigation',
      icon: <Flame className="h-4 w-4 text-orange-400" />,
      action: () => {
        setActiveView('ember-chat');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open Sacred Sigil Forge',
      category: 'Navigation',
      icon: <Layers className="h-4 w-4 text-purple-400" />,
      action: () => {
        setActiveView('sigil-forge');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Walk Around Sanctuary (3D First-Person Temple Exploration)',
      category: 'Navigation',
      icon: <Footprints className="h-4 w-4 text-amber-400" />,
      action: () => {
        setActiveView('walkthrough');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Open Sanctuary Chronicle (Tome Journal)',
      category: 'Navigation',
      icon: <BookOpen className="h-4 w-4 text-indigo-400" />,
      action: () => {
        setActiveView('journal');
        setCommandPaletteOpen(false);
      },
    },
    {
      label: 'Enter Sanctum Temple Dashboard',
      category: 'Navigation',
      icon: <Compass className="h-4 w-4 text-zinc-300" />,
      action: () => {
        setActiveView('sanctuary');
        setCommandPaletteOpen(false);
      },
    },
  ];

  const handleCommandExecute = (cmd: string) => {
    const raw = cmd.trim().toLowerCase();
    if (raw.startsWith('/theme') || raw.startsWith('/variant')) {
      const parts = raw.split(' ');
      if (parts.length > 1) {
        const sub = parts[1];
        if (sub.includes('solar') || sub.includes('ember') || sub.includes('orange')) setTheme('solar_ember');
        else if (sub.includes('astral') || sub.includes('amethyst') || sub.includes('purple') || sub.includes('violet')) setTheme('astral_amethyst');
        else if (sub.includes('matrix') || sub.includes('green') || sub.includes('emerald') || sub.includes('cyber')) setTheme('cyber_matrix');
        else if (sub.includes('crimson') || sub.includes('red') || sub.includes('blood')) setTheme('crimson_sanctum');
        else if (sub.includes('frost') || sub.includes('cyan') || sub.includes('ice') || sub.includes('blue')) setTheme('frost_ether');
      } else {
        toggleThemeModal();
      }
    } else if (raw.startsWith('/cast')) {
      const intention = cmd.slice(5).trim() || 'Cosmic Guidance';
      selectSpread('trinity_past_present_future');
      drawSpreadCards(intention);
      setActiveView('oracle');
      addLog('ritual', `✦ Cast spread executed for intention: "${intention}"`);
    } else if (raw === '/93' || raw === '/thelema') {
      setFrequency(93);
      setGeometry('unicursal_hexagram');
      toggleAudioHum();
      addLog('ritual', '⚡ Aligned 93 Current: Sovereign Will + Unicursal Hexagram');
    } else if (raw.startsWith('/freq') || raw.startsWith('/hz')) {
      const f = parseFloat(raw.split(' ')[1]) || 93;
      setFrequency(f);
    } else if (raw.startsWith('/geo') || raw.startsWith('/geometry') || raw.startsWith('/pattern')) {
      const g = raw.split(' ')[1] as SacredGeometryId;
      if (SACRED_GEOMETRIES[g]) {
        setGeometry(g);
      } else if (g.includes('metatron')) {
        setGeometry('metatron');
      } else if (g.includes('flower')) {
        setGeometry('flower_of_life');
      } else if (g.includes('sri') || g.includes('yantra')) {
        setGeometry('sri_yantra');
      } else if (g.includes('merkaba')) {
        setGeometry('merkaba');
      } else if (g.includes('hex') || g.includes('unicursal')) {
        setGeometry('unicursal_hexagram');
      } else if (g.includes('tesseract')) {
        setGeometry('tesseract');
      }
    } else if (raw === '/hum' || raw === '/drone') {
      toggleAudioHum();
    } else if (raw.startsWith('/ignis') || raw === '/faucet') {
      claimFaucet();
    } else if (raw === '/walk' || raw === '/explore' || raw === '/3d' || raw === '/walkaround') {
      setActiveView('walkthrough');
    } else if (raw.startsWith('/realm')) {
      const target = raw.split(' ')[1] as RealmView;
      if (['sanctuary', 'walkthrough', 'oracle', 'ember-chat', 'sigil-forge', 'journal', 'web3-vault'].includes(target)) {
        setActiveView(target);
      }
    } else if (raw === '/clear') {
      clearLogs();
    } else if (raw.startsWith('/sigil')) {
      const int = cmd.slice(6).trim() || 'Illumination & Protection';
      createSigil(int, 'fire', 'flower_of_life');
      setActiveView('sigil-forge');
    }

    setCommandPaletteOpen(false);
  };

  const filtered = quickActions.filter(a =>
    a.label.toLowerCase().includes(inputQuery.toLowerCase()) || a.category.toLowerCase().includes(inputQuery.toLowerCase())
  );

  return (
    <div
      id="command-palette-overlay"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/85 p-4 pt-20 backdrop-blur-md"
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/15 bg-[#0a0a0a] shadow-2xl text-[#d4d4d8]"
        onClick={e => e.stopPropagation()}
        style={{
          boxShadow: '0 0 45px rgba(0,0,0,0.8), inset 0 0 16px rgba(255,255,255,0.02)',
        }}
      >
        {/* Input bar */}
        <div className="flex items-center border-b border-white/10 px-4 py-3.5">
          <Terminal className="mr-3 h-5 w-5" style={{ color: activeThemeConfig.accentColor }} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command (/theme, /cast, /freq 528, /ignis, /sigil) or search action..."
            value={inputQuery}
            onChange={e => setInputQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                if (inputQuery.startsWith('/')) {
                  handleCommandExecute(inputQuery);
                } else if (filtered.length > 0) {
                  filtered[0].action();
                }
              }
            }}
            className="flex-1 bg-transparent font-mono text-sm text-white placeholder:text-white/30 outline-none"
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="rounded border border-white/10 bg-white/5 p-1 text-white/50 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Command hints */}
        <div className="flex items-center gap-2 border-b border-white/5 bg-white/5 px-4 py-1.5 text-[11px] font-mono text-white/50 overflow-x-auto scrollbar-none">
          <span>Commands:</span>
          <span className="text-orange-400">/theme [name]</span>
          <span>•</span>
          <span className="text-amber-300">/cast [intent]</span>
          <span>•</span>
          <span className="text-cyan-300">/freq [hz]</span>
          <span>•</span>
          <span className="text-emerald-300">/hum</span>
          <span>•</span>
          <span className="text-rose-300">/ignis</span>
          <span>•</span>
          <span className="text-purple-300">/sigil</span>
        </div>

        {/* Action list */}
        <div className="max-h-80 overflow-y-auto p-2 scrollbar-none space-y-1">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs font-mono text-white/40">
              No matching command found. Press <kbd className="text-orange-400">ENTER</kbd> to evaluate as terminal script.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-xs transition-colors hover:bg-white/10 group cursor-pointer border border-transparent hover:border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded border border-white/10 bg-white/5 group-hover:border-white/20">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-medium text-white group-hover:text-white font-serif">{item.label}</div>
                    <div className="text-[10px] font-mono text-white/40">{item.category}</div>
                  </div>
                </div>
                <div className="font-mono text-[10px] text-white/40 group-hover:text-orange-400">RUN ↵</div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

