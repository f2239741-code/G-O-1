import React, { useState } from 'react';
import { useTerminalStore } from '../../store/useTerminalStore';
import { useUserStore } from '../../store/useUserStore';
import { ShieldAlert, Cpu, Activity, Database, RefreshCw, Trash2, CheckCircle2, Lock, Terminal } from 'lucide-react';

export const AdminTemplePanel: React.FC = () => {
  const { systemStatus, logs, clearLogs, addLog } = useTerminalStore();
  const { user } = useUserStore();
  const [purged, setPurged] = useState(false);

  const handlePurgeMemory = () => {
    setPurged(true);
    clearLogs();
    addLog('cyber', '⚡ SYSTEM MEMORY BUFFER PURGED & HARMONIZED.');
    setTimeout(() => setPurged(false), 3000);
  };

  if (user.role !== 'admin') {
    return (
      <div className="relative mx-auto max-w-2xl px-4 py-20 text-center text-[#d4d4d8]">
        <div className="rounded-xl border border-red-500/20 bg-[#0a0a0a] p-8 shadow-2xl">
          <Lock className="mx-auto h-10 w-10 text-red-400 mb-4" />
          <h2 className="font-serif text-xl font-bold text-white">Hierarchical Access Restriction</h2>
          <p className="mt-2 text-xs font-mono text-white/50">
            This sector is restricted to Grand Magus Overseers. Your current role is: <strong className="text-orange-400">{user.role}</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-6 text-[#d4d4d8]">
      <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-orange-400">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>GRAND OVERSEER TEMPLE // RBAC ADMIN LAYER</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Lucifera_OS Master Console
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/60">
              Real-time telemetry, memory allocation, and systemic diagnostic controls.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePurgeMemory}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-white/80 hover:bg-white/10 transition-colors"
            >
              {purged ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>MEMORY RECALIBRATED</span>
                </>
              ) : (
                <>
                  <Trash2 className="h-3.5 w-3.5 text-orange-400" />
                  <span>PURGE BUFFER</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Telemetry stats */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <div className="text-[11px] font-mono text-white/40 flex items-center gap-1.5 uppercase">
              <Cpu className="h-3.5 w-3.5 text-orange-400" /> Memory Heap
            </div>
            <div className="mt-1 font-mono text-2xl font-black text-white">
              {systemStatus.memoryUsagePercent}%
            </div>
            <div className="text-[10px] text-white/40">Allocation: 256MB / 1024MB</div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <div className="text-[11px] font-mono text-white/40 flex items-center gap-1.5 uppercase">
              <Activity className="h-3.5 w-3.5 text-orange-400" /> Gas Velocity
            </div>
            <div className="mt-1 font-mono text-2xl font-black text-white">
              {systemStatus.gasPriceGwei} <span className="text-xs font-normal text-white/40">GWEI</span>
            </div>
            <div className="text-[10px] text-white/40">Polygon PoS Matrix</div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <div className="text-[11px] font-mono text-white/40 flex items-center gap-1.5 uppercase">
              <Database className="h-3.5 w-3.5 text-orange-400" /> Block Height
            </div>
            <div className="mt-1 font-mono text-2xl font-black text-white">
              #{systemStatus.blockHeight}
            </div>
            <div className="text-[10px] text-white/40">Finality: Instantaneous</div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <div className="text-[11px] font-mono text-white/40 flex items-center gap-1.5 uppercase">
              <Terminal className="h-3.5 w-3.5 text-orange-400" /> AI Engine
            </div>
            <div className="mt-1 font-mono text-base font-bold text-white truncate">
              Gemini 3.7 Flash
            </div>
            <div className="text-[10px] text-white/40">Telemetry Active</div>
          </div>
        </div>
      </div>

      {/* Logs stream */}
      <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 font-mono text-xs text-white/80">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <span className="font-bold text-white/50 text-[11px] uppercase tracking-wider">ADMIN EVENT STREAM // AUDIT LOGS</span>
          <button onClick={clearLogs} className="text-white/40 hover:text-white text-xs cursor-pointer">
            Clear Logs
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto space-y-2">
          {logs.map(log => (
            <div key={log.id} className="flex items-start gap-3 rounded border border-white/5 bg-white/5 p-2">
              <span className="text-white/40">[{log.timestamp}]</span>
              <span
                className={`font-semibold uppercase text-[10px] px-1.5 py-0.5 rounded border ${
                  log.level === 'ritual'
                    ? 'border-orange-500/30 bg-orange-950/30 text-orange-400'
                    : log.level === 'cyber'
                    ? 'border-cyan-500/30 bg-cyan-950/30 text-cyan-400'
                    : log.level === 'warn'
                    ? 'border-red-500/30 bg-red-950/30 text-red-400'
                    : 'border-white/10 bg-white/5 text-white/60'
                }`}
              >
                [{log.level}]
              </span>
              <span className="flex-1 text-white/80">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
