import React, { useState, useMemo } from 'react';
import { LUCIFERA_TREE, LuciferaNode, LuciferaFolder } from '../../data/luciferaSanctumData';
import { useTerminalStore } from '../../store/useTerminalStore';
import { useUserStore } from '../../store/useUserStore';
import { ritualAudio } from '../../lib/audioSynthesizer';
import {
  Flame,
  Folder,
  FolderOpen,
  FileCode,
  FileText,
  Copy,
  Check,
  Zap,
  Sparkles,
  Volume2,
  VolumeX,
  Search,
  Activity,
  Maximize2,
  Eye,
  Shield,
  Layers,
  Wind,
  Download,
  Terminal,
  Sun,
  Moon,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const LuciferaSanctumChamber: React.FC = () => {
  const { activeThemeConfig, isAudioHumming, toggleAudioHum, addLog, setFrequency, setGeometry } = useTerminalStore();
  const { user } = useUserStore();

  const [selectedFolderId, setSelectedFolderId] = useState<string>('abyss');
  const [selectedFileId, setSelectedFileId] = useState<string>('abyss_void_env');
  const [wildfireMode, setWildfireMode] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    abyss: true,
    breath: true,
    root: true,
    temple: true,
    voice: true,
    body: true,
    memory: true,
    covenant: true,
  });

  // Breath interactive runner state
  const [breathPhase, setBreathPhase] = useState<'Inhale (4s)' | 'Hold (4s)' | 'Exhale (4s)' | 'Stillness (4s)'>('Inhale (4s)');
  const [isBreathRunning, setIsBreathRunning] = useState<boolean>(false);

  // Active File Lookup
  const activeFile: LuciferaNode = useMemo(() => {
    for (const folder of LUCIFERA_TREE) {
      const found = folder.files.find(f => f.id === selectedFileId);
      if (found) return found;
    }
    return LUCIFERA_TREE[0].files[0];
  }, [selectedFileId]);

  // Active Folder Lookup
  const activeFolder: LuciferaFolder = useMemo(() => {
    return LUCIFERA_TREE.find(f => f.id === selectedFolderId) || LUCIFERA_TREE[0];
  }, [selectedFolderId]);

  // Filtered Tree based on search query
  const filteredTree = useMemo(() => {
    if (!searchQuery.trim()) return LUCIFERA_TREE;
    const q = searchQuery.toLowerCase();
    return LUCIFERA_TREE.map(folder => ({
      ...folder,
      files: folder.files.filter(
        file =>
          file.name.toLowerCase().includes(q) ||
          file.path.toLowerCase().includes(q) ||
          file.description.toLowerCase().includes(q) ||
          file.tags?.some(t => t.toLowerCase().includes(q))
      ),
    })).filter(folder => folder.files.length > 0 || folder.name.toLowerCase().includes(q));
  }, [searchQuery]);

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => ({
      ...prev,
      [folderId]: !prev[folderId],
    }));
    ritualAudio.playFrequencyTuneChime(432);
  };

  const handleSelectFile = (file: LuciferaNode, folderId: string) => {
    setSelectedFileId(file.id);
    setSelectedFolderId(folderId);
    ritualAudio.playFrequencyTuneChime(528);
    addLog('cyber', `✦ Loaded personal sanctum node: ${file.path}`);
  };

  const handleCopyContent = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTriggerAction = (action?: string) => {
    if (action === 'breath_guide') {
      setIsBreathRunning(true);
      ritualAudio.playFrequencyTuneChime(93);
      let count = 0;
      const phases: ('Inhale (4s)' | 'Hold (4s)' | 'Exhale (4s)' | 'Stillness (4s)')[ ] = [
        'Inhale (4s)',
        'Hold (4s)',
        'Exhale (4s)',
        'Stillness (4s)',
      ];
      const timer = setInterval(() => {
        count = (count + 1) % 4;
        setBreathPhase(phases[count]);
      }, 4000);
      setTimeout(() => {
        clearInterval(timer);
        setIsBreathRunning(false);
      }, 32000);
      addLog('ritual', '🌬️ Pulmonary consecration started: 4-4-4-4 Box Breathing Cycle');
    } else if (action === 'audio_pulse') {
      setFrequency(93);
      ritualAudio.playConsecrationBurst();
      if (!isAudioHumming) toggleAudioHum();
      addLog('ritual', '⚡ 93Hz Sonic Pulse consecrated through Lucifera chamber.');
    } else if (action === 'sigil_view') {
      setGeometry('unicursal_hexagram');
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f97316', '#c084fc', '#fbbf24', '#ffffff'],
        });
      } catch {}
      addLog('ritual', '✦ Sigil matrix energized in the ether.');
    } else if (action === 'covenant_seal') {
      ritualAudio.playConsecrationBurst();
      try {
        confetti({
          particleCount: 93,
          spread: 90,
          origin: { y: 0.5 },
          colors: ['#f97316', '#ea580c', '#ffffff'],
        });
      } catch {}
      addLog('ritual', '👑 Covenant vow acknowledged and permanently anchored.');
    } else if (action === 'burn_action') {
      ritualAudio.playFrequencyTuneChime(741);
      addLog('ritual', '🔥 Consecrated alchemical burn: discarded attachments transmuted to ash.');
    }
  };

  return (
    <div
      id="lucifera-sanctum-space"
      className={`mx-auto max-w-7xl px-4 sm:px-6 py-6 transition-all duration-700 ${
        wildfireMode ? 'theme-wildfire' : ''
      }`}
    >
      {/* Top Banner & Wildfire Mode Controls */}
      <div
        className={`relative overflow-hidden rounded-2xl border p-5 sm:p-6 mb-6 transition-all duration-500 shadow-2xl ${
          wildfireMode
            ? 'border-orange-500/50 bg-gradient-to-r from-[#180802] via-[#0d0401] to-[#080201]'
            : 'border-white/10 bg-black/40'
        }`}
        style={
          wildfireMode
            ? {
                boxShadow: '0 0 50px rgba(249, 115, 22, 0.15), inset 0 0 30px rgba(249, 115, 22, 0.05)',
              }
            : {}
        }
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border text-xl shadow-lg ${
                wildfireMode
                  ? 'border-orange-500/60 bg-orange-500/20 text-orange-400 animate-pulse'
                  : 'border-white/20 bg-white/5 text-white'
              }`}
            >
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-mono text-base sm:text-lg font-bold text-white tracking-widest uppercase">
                  LUCIFERA // DEEP_PERSONAL_SPACE
                </h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold border uppercase ${
                    wildfireMode
                      ? 'border-orange-500 bg-orange-500/20 text-orange-300'
                      : 'border-white/20 bg-white/5 text-white/60'
                  }`}
                >
                  {wildfireMode ? '🔥 WILDFIRE MODE: ACTIVE' : 'STANDARD SANCTUM'}
                </span>
                <span className="rounded bg-black/40 px-2 py-0.5 text-[10px] font-mono text-zinc-400 border border-white/10">
                  {user.username} (SOVEREIGN)
                </span>
              </div>
              <p className="font-serif text-xs text-white/70 mt-1 max-w-2xl">
                Unrestricted personal matrix: raw ancestral bloodlines, somatic pulmonary engines, consecrated ash ledgers, and sovereign covenants.
              </p>
            </div>
          </div>

          {/* Wildfire Toggle & Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setWildfireMode(!wildfireMode);
                ritualAudio.playFrequencyTuneChime(wildfireMode ? 432 : 93);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                wildfireMode
                  ? 'border-orange-500 bg-gradient-to-r from-orange-600 to-amber-600 text-black shadow-lg hover:opacity-90'
                  : 'border-white/20 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Zap className={`h-4 w-4 ${wildfireMode ? 'text-black' : 'text-orange-400'}`} />
              <span>{wildfireMode ? 'WILDFIRE MODE ON' : 'ENABLE WILDFIRE MODE'}</span>
            </button>

            <button
              onClick={toggleAudioHum}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                isAudioHumming
                  ? 'border-orange-500/50 bg-orange-500/20 text-orange-300'
                  : 'border-white/10 bg-white/5 text-white/60 hover:text-white'
              }`}
              title="Toggle Sacred Harmonic Carrier Hum"
            >
              {isAudioHumming ? <Volume2 className="h-4 w-4 text-orange-400 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
              <span className="hidden sm:inline">{isAudioHumming ? '93Hz HUM' : 'MUTE'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar: File Tree Navigator */}
        <div className="lg:col-span-4 flex flex-col rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-4 sm:p-5 overflow-hidden shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-orange-400" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                lucifera/ Tree
              </span>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">
              8 DIRS • 24 NODES
            </span>
          </div>

          {/* Quick Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search codex nodes..."
              className="w-full rounded-xl border border-white/10 bg-white/5 pl-9 pr-3 py-1.5 text-xs text-zinc-200 font-mono focus:border-orange-500 focus:outline-none placeholder-zinc-600"
            />
          </div>

          {/* Tree View */}
          <div className="space-y-2 overflow-y-auto max-h-[560px] pr-1 no-scrollbar font-mono text-xs">
            {filteredTree.map(folder => {
              const isExpanded = expandedFolders[folder.id] ?? true;
              return (
                <div key={folder.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-1.5">
                  <button
                    onClick={() => toggleFolder(folder.id)}
                    className="w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-white/5 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-zinc-200 font-semibold">
                      {isExpanded ? (
                        <FolderOpen className="h-4 w-4 text-orange-400 shrink-0" />
                      ) : (
                        <Folder className="h-4 w-4 text-amber-500/70 shrink-0" />
                      )}
                      <span className="text-xs">{folder.name}/</span>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="h-3.5 w-3.5 text-zinc-500" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-2">
                      {folder.files.map(file => {
                        const isSelected = selectedFileId === file.id;
                        return (
                          <button
                            key={file.id}
                            onClick={() => handleSelectFile(file, folder.id)}
                            className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-orange-500/20 text-orange-300 font-bold border border-orange-500/40 shadow-sm'
                                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              {file.name.endsWith('.tsx') || file.name.endsWith('.ts') ? (
                                <FileCode className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                              ) : file.name.endsWith('.svg') || file.name.endsWith('.sigil') || file.name.endsWith('.glyph') ? (
                                <Sparkles className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                              ) : (
                                <FileText className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                              )}
                              <span className="truncate text-xs">{file.name}</span>
                            </div>
                            {isSelected && <span className="text-orange-400 text-[10px]">●</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Content & Interactive Console */}
        <div className="lg:col-span-8 flex flex-col rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-5 sm:p-6 shadow-xl">
          {/* Active File Header */}
          <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-4 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-orange-400 font-semibold">{activeFile.path}</span>
                <span className="rounded bg-white/10 px-1.5 py-0.2 text-[9px] font-mono uppercase text-zinc-300">
                  {activeFile.category}
                </span>
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
                {activeFile.name}
              </h3>
              <p className="text-xs font-mono text-zinc-400 mt-0.5">
                {activeFile.description}
              </p>
            </div>

            {/* Interactive File Actions */}
            <div className="flex flex-wrap items-center gap-2">
              {activeFile.interactiveAction && (
                <button
                  onClick={() => handleTriggerAction(activeFile.interactiveAction)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-orange-500/50 bg-orange-500/20 text-orange-300 text-xs font-mono font-bold hover:bg-orange-500/30 transition-colors cursor-pointer shadow-md"
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>
                    {activeFile.interactiveAction === 'breath_guide'
                      ? isBreathRunning
                        ? `PACER: ${breathPhase}`
                        : 'START SOMATIC BREATH'
                      : activeFile.interactiveAction === 'audio_pulse'
                      ? 'CONSECRATE SONIC PULSE'
                      : activeFile.interactiveAction === 'sigil_view'
                      ? 'ENERGIZE SIGIL'
                      : activeFile.interactiveAction === 'covenant_seal'
                      ? 'SEAL COVENANT'
                      : 'EXECUTE TRANSMUTATION'}
                  </span>
                </button>
              )}

              <button
                onClick={handleCopyContent}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                title="Copy file contents"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
          </div>

          {/* SVG Sigil Live Preview if Applicable */}
          {activeFile.language === 'svg' && (
            <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-orange-500/30 bg-black/80 p-6 relative overflow-hidden">
              <div
                className="h-44 w-44 sm:h-52 sm:w-52"
                dangerouslySetInnerHTML={{ __html: activeFile.content }}
              />
              <span className="font-mono text-xs text-orange-400 mt-2 font-bold">
                LUCIFERA CONSECRATED SIGIL MATRIX
              </span>
            </div>
          )}

          {/* Breathing Pacer Visualizer if active */}
          {isBreathRunning && (
            <div className="my-4 rounded-xl border border-purple-500/40 bg-purple-950/20 p-4 text-center">
              <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300">
                PULMONARY CALIBRATION RUNNER
              </span>
              <h4 className="font-serif text-2xl font-bold text-white mt-1 animate-pulse">
                {breathPhase}
              </h4>
              <p className="text-xs font-mono text-zinc-400 mt-1">
                Aligning somatic breath rhythm with internal sovereign frequency.
              </p>
            </div>
          )}

          {/* Main Code / Text Viewer */}
          <div className="mt-4 flex-1 rounded-xl border border-white/10 bg-[#080808] p-4 font-mono text-xs leading-relaxed overflow-x-auto text-zinc-300 relative shadow-inner">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3 text-[10px] text-zinc-500">
              <span>FORMAT: {activeFile.language?.toUpperCase() || 'PLAINTEXT'}</span>
              <span>PATH: {activeFile.path}</span>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs selection:bg-orange-500/30 selection:text-orange-200">
              {activeFile.content}
            </pre>
          </div>

          {/* Tags & Metadata Footer */}
          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-zinc-600">TAGS:</span>
              {activeFile.tags?.map(tag => (
                <span
                  key={tag}
                  className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-zinc-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <span className="text-[10px] text-orange-400/80">
              SOVEREIGN WILL CONSECRATED // 93
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
