import React, { useEffect } from 'react';
import { useTerminalStore } from './store/useTerminalStore';
import { useUserStore } from './store/useUserStore';
import { RitualParticleCanvas } from './components/oracle/RitualParticleCanvas';
import { TerminalHeader } from './components/lucifera/TerminalHeader';
import { CommandPalette } from './components/lucifera/CommandPalette';
import { ThemeSelectorModal } from './components/lucifera/ThemeSelectorModal';
import { SanctuaryHome } from './components/sanctuary/SanctuaryHome';
import { SanctuaryWalkthrough } from './components/sanctuary/SanctuaryWalkthrough';
import { TarotSpreadBoard } from './components/oracle/TarotSpreadBoard';
import { EmberChatInterface } from './components/oracle/EmberChatInterface';
import { SacredSigilGenerator } from './components/oracle/SacredSigilGenerator';
import { FlameworkCodex } from './components/flamework/FlameworkCodex';
import { LuciferaSanctumChamber } from './components/lucifera/LuciferaSanctumChamber';
import { SanctuaryJournal } from './components/sanctuary/SanctuaryJournal';
import { IgnisTokenBalance } from './components/web3/IgnisTokenBalance';
import { FundTheRiseModal } from './components/sanctuary/FundTheRiseModal';

export default function App() {
  const {
    activeView,
    activeThemeConfig,
    isAudioHumming,
    isFundModalOpen,
    setFundModalOpen,
  } = useTerminalStore();
  const { setOfflineStatus } = useUserStore();

  // Online / Offline listener
  useEffect(() => {
    const handleOnline = () => setOfflineStatus(false);
    const handleOffline = () => setOfflineStatus(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setOfflineStatus]);

  const renderActiveRealm = () => {
    switch (activeView) {
      case 'sanctuary':
        return <SanctuaryHome />;
      case 'walkthrough':
        return <SanctuaryWalkthrough />;
      case 'oracle':
        return <TarotSpreadBoard />;
      case 'ember-chat':
        return <EmberChatInterface />;
      case 'sigil-forge':
        return <SacredSigilGenerator />;
      case 'flamework':
        return <FlameworkCodex />;
      case 'lucifera-sanctum':
        return <LuciferaSanctumChamber />;
      case 'journal':
        return <SanctuaryJournal />;
      case 'web3-vault':
        return <IgnisTokenBalance />;
      default:
        return <SanctuaryHome />;
    }
  };

  return (
    <div
      className="relative min-h-screen text-[#d4d4d8] flex flex-col justify-between transition-colors duration-500"
      style={{ backgroundColor: activeThemeConfig.canvasBg }}
    >
      {/* 60fps Sacred Particle & Orbit Matrix Background dynamically aligned to active theme */}
      <RitualParticleCanvas
        isHumming={isAudioHumming}
        intensity="high"
        elementTheme={activeThemeConfig.elementTheme}
      />

      {/* Cybernetic OS Shell Header */}
      <TerminalHeader />

      {/* Main Realm Body with Smooth Transition Container */}
      <main className="relative z-10 flex-1 pb-8">
        {renderActiveRealm()}
      </main>

      {/* Sophisticated Dark Telemetry Footer */}
      <footer className="relative z-20 border-t border-white/10 bg-[#050505]/90 backdrop-blur-md px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between text-[10px] font-mono text-white/50">
        <div className="flex items-center gap-3">
          <span style={{ color: activeThemeConfig.accentColor }}>●</span>
          <span className="uppercase tracking-widest text-white/70">Theme: {activeThemeConfig.name}</span>
          <span className="hidden md:inline text-white/20">|</span>
          <span className="hidden md:inline text-white/40">ANONYMOUS SOVEREIGN NODE // UNENCUMBERED</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/40">TERMINAL_ID: 982-LUCIFERA</span>
          <div className="h-3 w-px bg-white/10" />
          <span className="text-white/40">GUARDIAN_ORACLE_OS // v.1.0.4</span>
        </div>
      </footer>

      {/* Modals & Command Launcher */}
      <ThemeSelectorModal />
      <CommandPalette />
      <FundTheRiseModal isOpen={isFundModalOpen} onClose={() => setFundModalOpen(false)} />
    </div>
  );
}
