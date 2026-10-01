import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useTerminalStore, RealmView } from '../../store/useTerminalStore';
import { useUserStore } from '../../store/useUserStore';
import { SystemStatusBadge } from './SystemStatusBadge';
import { formatAddress } from '../../lib/utils';
import {
  Volume2,
  VolumeX,
  Flame,
  Terminal,
  Compass,
  Sparkles,
  BookOpen,
  ShieldAlert,
  Wallet,
  UserCheck,
  Layers,
  Palette,
  Footprints,
  Zap,
  Crown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface TerminalHeaderProps {
  onOpenAuth?: () => void;
  onOpenWallet?: () => void;
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = () => {
  const {
    activeView,
    setActiveView,
    activeThemeConfig,
    toggleThemeModal,
    toggleFundModal,
    isAudioHumming,
    toggleAudioHum,
    toggleCommandPalette,
  } = useTerminalStore();
  const { user } = useUserStore();

  const navScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = useCallback(() => {
    const el = navScrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    checkScrollability();
    const el = navScrollRef.current;
    if (!el) return;

    el.addEventListener('scroll', checkScrollability, { passive: true });
    window.addEventListener('resize', checkScrollability);

    return () => {
      el.removeEventListener('scroll', checkScrollability);
      window.removeEventListener('resize', checkScrollability);
    };
  }, [checkScrollability]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!navScrollRef.current) return;
    const distance = 240;
    navScrollRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  // Auto-scroll active nav item into view
  useEffect(() => {
    if (!navScrollRef.current) return;
    const activeBtn = navScrollRef.current.querySelector<HTMLButtonElement>('[data-active="true"]');
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeView]);

  const navItems: { id: RealmView; label: string; icon: React.ReactNode }[] = [
    { id: 'sanctuary', label: 'The_Sanctuary', icon: <Compass className="h-3.5 w-3.5" /> },
    { id: 'lucifera-sanctum', label: 'Lucifera_Sanctum 🔥', icon: <Flame className="h-3.5 w-3.5 text-orange-400" /> },
    { id: 'walkthrough', label: 'Walk_Around_3D ✦', icon: <Footprints className="h-3.5 w-3.5" /> },
    { id: 'oracle', label: 'Oracle_Chamber', icon: <Sparkles className="h-3.5 w-3.5" /> },
    { id: 'ember-chat', label: 'Ember_Conduit', icon: <Flame className="h-3.5 w-3.5" /> },
    { id: 'flamework', label: 'FLAMEWORK_Codex ⚡', icon: <Flame className="h-3.5 w-3.5 text-orange-400" /> },
    { id: 'sigil-forge', label: 'Ritual_Forge', icon: <Layers className="h-3.5 w-3.5" /> },
    { id: 'journal', label: 'Void_Vault', icon: <BookOpen className="h-3.5 w-3.5" /> },
    { id: 'web3-vault', label: 'Ignis_Staking', icon: <Wallet className="h-3.5 w-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#050505]/95 backdrop-blur-xl select-none">
      {/* Top Telemetry and Identity Strip */}
      <div className="flex flex-wrap items-center justify-between border-b border-white/10 px-4 sm:px-6 py-3 gap-3">
        {/* Left: Rotated Diamond Branding and OS Title */}
        <div className="flex items-center gap-3.5">
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br ${activeThemeConfig.swatchGradient} rounded-sm rotate-45 border border-white/20 flex items-center justify-center shrink-0`}
            style={{ boxShadow: activeThemeConfig.glowEffect }}
          >
            <span className="-rotate-45 text-white font-bold text-lg sm:text-xl leading-none">G</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-sm font-mono tracking-widest text-white uppercase font-semibold">
                Guardian_Oracle_OS // v.1.0.4
              </h1>
              <span
                className="hidden sm:inline-block text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded border"
                style={{
                  color: activeThemeConfig.accentColor,
                  borderColor: activeThemeConfig.accentBorder,
                  backgroundColor: activeThemeConfig.accentBg,
                }}
              >
                {activeThemeConfig.name}
              </span>
            </div>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-tight flex items-center gap-1.5">
              <span>Sanctuary Terminal // Unencumbered & Open</span>
            </p>
          </div>
        </div>

        {/* Center: System Status & Frequency telemetry */}
        <div className="hidden lg:flex items-center">
          <SystemStatusBadge />
        </div>

        {/* Right Controls: Fund the Rise, Theme variation, Audio Drone, CLI, Ignis Balance, Account */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* FUND THE RISE Crowdfunding Button */}
          <button
            onClick={toggleFundModal}
            className="flex items-center gap-1.5 rounded-lg border border-amber-500/60 bg-gradient-to-r from-amber-950/70 via-orange-950/50 to-zinc-900 px-3 py-1.5 text-xs font-mono font-bold text-amber-200 hover:border-amber-400 hover:text-white transition-all shadow-[0_0_12px_rgba(245,158,11,0.25)] cursor-pointer group animate-pulse"
            title="Fund the Rise - Open-source physical resilience, mesh nodes & offline survival compute"
          >
            <Zap className="h-3.5 w-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="tracking-wide">FUND THE RISE</span>
          </button>

          {/* Aesthetic Realm Theme Variation Trigger */}
          <button
            onClick={toggleThemeModal}
            className="flex items-center gap-1.5 rounded border border-white/15 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 text-[11px] font-mono text-white transition-all cursor-pointer group"
            style={{ borderColor: activeThemeConfig.accentBorder }}
            title="Switch Aesthetic Variation & Temple Theme"
          >
            <Palette className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" style={{ color: activeThemeConfig.accentColor }} />
            <span className="hidden xl:inline font-semibold">THEMES</span>
          </button>

          {/* Audio Drone toggle */}
          <button
            onClick={toggleAudioHum}
            className={`flex items-center gap-1.5 rounded px-2 py-1.5 text-[11px] font-mono transition-colors cursor-pointer ${
              isAudioHumming
                ? 'border border-orange-500/50 bg-orange-950/40 text-orange-300 shadow-[0_0_8px_rgba(249,115,22,0.3)]'
                : 'border border-white/10 bg-white/5 text-white/50 hover:text-white'
            }`}
            style={
              isAudioHumming
                ? {
                    borderColor: activeThemeConfig.accentColor,
                    backgroundColor: activeThemeConfig.accentBg,
                    color: activeThemeConfig.accentColor,
                  }
                : {}
            }
            title="Toggle Solfeggio sacred ritual drone"
          >
            {isAudioHumming ? (
              <>
                <Volume2 className="h-3.5 w-3.5 animate-pulse" style={{ color: activeThemeConfig.accentColor }} />
                <span className="hidden sm:inline">HUM</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-white/40" />
                <span className="hidden sm:inline">OFF</span>
              </>
            )}
          </button>

          {/* Quick CLI Launcher */}
          <button
            onClick={toggleCommandPalette}
            className="hidden md:flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2 py-1.5 text-[11px] font-mono text-white/70 hover:border-white/20 hover:text-white transition-colors cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
            <kbd className="rounded bg-white/10 px-1 py-0.2 text-[9px] text-white/60">
              ⌘K
            </kbd>
          </button>

          {/* Ignis Balance Block */}
          <div
            className="flex flex-col items-end border-l border-white/10 pl-2.5 sm:pl-3"
          >
            <p className="text-[9px] font-mono text-white/40 uppercase">Sanctuary Flame</p>
            <p className="text-xs sm:text-sm font-bold text-white font-mono">
              {user.ignisBalance} <span className="text-[10px]" style={{ color: activeThemeConfig.accentColor }}>IGNIS</span>
            </p>
          </div>

          {/* Anonymous User Profile Display (Non-interactive) */}
          <div
            className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-mono text-white/80"
          >
            <UserCheck className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
            <span className="truncate max-w-[70px] sm:max-w-[90px]">{user.username}</span>
          </div>
        </div>
      </div>

      {/* Navigation Matrix Bar with Scroll Buttons */}
      <div className="relative flex h-11 items-center px-2 sm:px-4 bg-[#080808]/80 border-t border-white/[0.04]">
        {/* Left Scroll Button */}
        <button
          onClick={() => handleScroll('left')}
          disabled={!canScrollLeft}
          aria-label="Scroll navigation left"
          title="Scroll navigation left"
          className={`flex h-8 w-8 items-center justify-center rounded border transition-all cursor-pointer shrink-0 mr-1.5 ${
            canScrollLeft
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/40 shadow-[0_0_10px_rgba(255,255,255,0.1)]'
              : 'border-white/5 bg-transparent text-white/20 cursor-not-allowed opacity-40'
          }`}
          style={
            canScrollLeft
              ? {
                  borderColor: activeThemeConfig.accentBorder,
                }
              : undefined
          }
        >
          <ChevronLeft className="h-4 w-4" style={{ color: canScrollLeft ? activeThemeConfig.accentColor : undefined }} />
        </button>

        {/* Scrollable Container with Subtle Edge Fades */}
        <div className="relative flex-1 overflow-hidden">
          {/* Left Fade Gradient Mask */}
          {canScrollLeft && (
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[#080808] to-transparent z-10" />
          )}

          {/* Right Fade Gradient Mask */}
          {canScrollRight && (
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-[#080808] to-transparent z-10" />
          )}

          <div
            ref={navScrollRef}
            className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none w-full scroll-smooth"
          >
            {navItems.map(item => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  data-active={isActive}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded transition-all text-xs font-mono uppercase tracking-tighter cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-white/10 border border-white/25 text-white font-bold shadow-xs'
                      : 'text-white/55 border border-transparent hover:bg-white/5 hover:text-white'
                  }`}
                  style={
                    isActive
                      ? {
                          borderColor: activeThemeConfig.accentBorder,
                          backgroundColor: activeThemeConfig.accentBg,
                        }
                      : undefined
                  }
                >
                  <div
                    className={`w-2 h-2 rounded-full transition-all ${
                      isActive ? 'shadow-[0_0_8px]' : 'bg-white/20'
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: activeThemeConfig.accentColor,
                            boxShadow: `0 0 8px ${activeThemeConfig.accentColor}`,
                          }
                        : {}
                    }
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => handleScroll('right')}
          disabled={!canScrollRight}
          aria-label="Scroll navigation right"
          title="Scroll navigation right"
          className={`flex h-8 w-8 items-center justify-center rounded border transition-all cursor-pointer shrink-0 ml-1.5 ${
            canScrollRight
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/40 shadow-[0_0_10px_rgba(255,255,255,0.1)]'
              : 'border-white/5 bg-transparent text-white/20 cursor-not-allowed opacity-40'
          }`}
          style={
            canScrollRight
              ? {
                  borderColor: activeThemeConfig.accentBorder,
                }
              : undefined
          }
        >
          <ChevronRight className="h-4 w-4" style={{ color: canScrollRight ? activeThemeConfig.accentColor : undefined }} />
        </button>
      </div>
    </header>
  );
};

