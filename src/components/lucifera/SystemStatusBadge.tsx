import React from 'react';
import { useTerminalStore } from '../../store/useTerminalStore';
import { useUserStore } from '../../store/useUserStore';
import { Activity, Radio, Cpu, Wifi, WifiOff, Globe } from 'lucide-react';

export const SystemStatusBadge: React.FC = () => {
  const { systemStatus, isAudioHumming, activeFrequency } = useTerminalStore();
  const { isOffline } = useUserStore();

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
      {/* Network / Offline state */}
      <div
        className={`flex items-center gap-1.5 rounded px-2.5 py-1 border transition-colors ${
          isOffline
            ? 'border-red-500/40 bg-red-950/40 text-red-300'
            : 'border-white/10 bg-white/5 text-white/70'
        }`}
      >
        {isOffline ? <WifiOff className="h-3 w-3 text-red-400" /> : <Wifi className="h-3 w-3 text-orange-400" />}
        <span>{isOffline ? 'OFFLINE' : 'POLYGON_POS: CONNECTED'}</span>
      </div>

      {/* Sacred Harmonic Frequency */}
      <div
        className={`flex items-center gap-1.5 rounded px-2.5 py-1 border transition-colors ${
          isAudioHumming
            ? 'border-orange-500/40 bg-orange-950/30 text-orange-300 shadow-[0_0_8px_rgba(249,115,22,0.2)]'
            : 'border-white/10 bg-white/5 text-white/50'
        }`}
      >
        <Radio className={`h-3 w-3 ${isAudioHumming ? 'animate-pulse text-orange-400' : 'text-white/30'}`} />
        <span>{activeFrequency}Hz {isAudioHumming ? '(ACTIVE)' : '(STANDBY)'}</span>
      </div>

      {/* Latency & Block Height */}
      <div className="hidden xl:flex items-center gap-3 rounded border border-white/10 bg-white/5 px-2.5 py-1 text-white/50 text-[11px]">
        <span className="flex items-center gap-1">
          <Activity className="h-3 w-3 text-orange-400" />
          <span>{systemStatus.latencyMs}ms</span>
        </span>
        <span className="text-white/20">•</span>
        <span className="flex items-center gap-1">
          <Cpu className="h-3 w-3 text-white/60" />
          <span>BLK #{systemStatus.blockHeight}</span>
        </span>
        <span className="text-white/20">•</span>
        <span className="flex items-center gap-1">
          <Globe className="h-3 w-3 text-orange-400" />
          <span className="text-white/70">{systemStatus.astralAlignment}</span>
        </span>
      </div>
    </div>
  );
};
