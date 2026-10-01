import React, { useState, useMemo } from 'react';
import JSZip from 'jszip';
import {
  FLAMEWORK_STRUCTURE,
  TOTAL_DEFINED_NODES,
  FlameworkSection,
  FlameworkFile,
} from '../../data/flameworkData';
import {
  generateArchiveManifest,
  generateStandaloneOfflineHtml,
} from '../../lib/flamework/integrity';
import { useTerminalStore } from '../../store/useTerminalStore';
import { ritualAudio } from '../../lib/audioSynthesizer';
import {
  Folder,
  FolderOpen,
  FileText,
  Download,
  Copy,
  Check,
  Search,
  Flame,
  ShieldCheck,
  BookOpen,
  Compass,
  Sparkles,
  Zap,
  Radio,
  Layers,
  Moon,
  Sun,
  Printer,
  ChevronRight,
  ChevronDown,
  AlertTriangle,
  HardDrive,
  Share2,
  Lock,
  Cpu,
  Bookmark,
  Package,
  FileDown,
  Archive,
  Terminal,
  FileCode,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const FlameworkCodex: React.FC = () => {
  const { activeThemeConfig, addLog } = useTerminalStore();

  const [selectedSectionId, setSelectedSectionId] = useState<string>('00_START_HERE');
  const [selectedFileId, setSelectedFileId] = useState<string>('00_README');
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    '00_START_HERE': true,
    '01_FOUNDATION': true,
    '03_FIELD_GUIDES': true,
    '05_REAL_WORLD_ACTION': true,
    '06_TECHNOLOGY': true,
    '18_REPLICATION': true,
    '19_RECOVERY': true,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [blackoutMode, setBlackoutMode] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'compact'>('normal');
  const [copiedContent, setCopiedContent] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  // Truthful derived counters
  const populatedDirectoriesCount = FLAMEWORK_STRUCTURE.length;
  const totalFilesCount = useMemo(() => {
    return FLAMEWORK_STRUCTURE.reduce((acc, sec) => acc + sec.files.length, 0);
  }, []);

  // Toggle folder expansion in tree
  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => ({
      ...prev,
      [folderId]: !prev[folderId],
    }));
    // Only play audio if NOT in blackout mode
    if (!blackoutMode) {
      ritualAudio.playFrequencyTuneChime(432);
    }
  };

  // Find active file
  const activeFile = useMemo(() => {
    for (const sec of FLAMEWORK_STRUCTURE) {
      const f = sec.files.find(item => item.id === selectedFileId);
      if (f) return f;
    }
    return FLAMEWORK_STRUCTURE[0].files[0];
  }, [selectedFileId]);

  // Filtered structure based on search
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return FLAMEWORK_STRUCTURE;
    const q = searchQuery.toLowerCase();

    return FLAMEWORK_STRUCTURE.map(sec => {
      const matchedFiles = sec.files.filter(
        f =>
          f.name.toLowerCase().includes(q) ||
          f.title.toLowerCase().includes(q) ||
          f.summary.toLowerCase().includes(q) ||
          f.tags.some(t => t.toLowerCase().includes(q)) ||
          f.content.toLowerCase().includes(q)
      );
      return {
        ...sec,
        files: matchedFiles,
      };
    }).filter(sec => sec.files.length > 0 || sec.displayTitle.toLowerCase().includes(q));
  }, [searchQuery]);

  // Select file handler
  const handleSelectFile = (secId: string, fileId: string) => {
    setSelectedSectionId(secId);
    setSelectedFileId(fileId);
    setExpandedFolders(prev => ({ ...prev, [secId]: true }));
    if (!blackoutMode) {
      ritualAudio.playFrequencyTuneChime(528);
    }
  };

  // Copy current file Markdown to clipboard
  const handleCopyMarkdown = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopiedContent(true);
    setTimeout(() => setCopiedContent(false), 2000);
    if (!blackoutMode) {
      ritualAudio.playSigilActivation();
    }
    addLog('cyber', `📋 Copied [${activeFile.name}] Markdown to system clipboard`);
  };

  // Download Current Active File
  const handleDownloadActiveFile = () => {
    if (!activeFile) return;
    const blob = new Blob([activeFile.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeFile.name;
    link.click();
    if (!blackoutMode) {
      ritualAudio.playSigilActivation();
    }
    addLog('cyber', `💾 Downloaded individual file [${activeFile.name}]`);
  };

  // 1. Download Standalone Offline HTML Reader (.HTML)
  const handleDownloadOfflineHtmlReader = () => {
    setIsExporting(true);
    if (!blackoutMode) {
      ritualAudio.playConsecrationBurst();
    }

    const htmlContent = generateStandaloneOfflineHtml();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `OPEN_ME_FLAMEWORK_${Date.now()}.html`;
    link.click();

    setExportMessage('✓ Standalone Air-Gapped HTML Reader downloaded!');
    setTimeout(() => setExportMessage(null), 5000);
    setIsExporting(false);
    addLog('ritual', `📦 Exported OPEN_ME_FLAMEWORK.html (Zero-dependency standalone app)`);
  };

  // 2. Download Master Single Markdown Book (.md)
  const handleDownloadMasterMarkdown = () => {
    setIsExporting(true);
    if (!blackoutMode) {
      ritualAudio.playConsecrationBurst();
    }

    let masterMarkdown = `# /FLAMEWORK // THE MASTER CODEX OF SOVEREIGNTY\n`;
    masterMarkdown += `> "If everything goes dark for awhile — what could be taught from the code itself?"\n\n`;
    masterMarkdown += `✦ **ARCHIVE STATUS**: ${populatedDirectoriesCount} ACTIVE NODES // ${TOTAL_DEFINED_NODES} DEFINED\n`;
    masterMarkdown += `✦ **TOTAL FILES**: ${totalFilesCount}\n`;
    masterMarkdown += `✦ **CONSECRATION**: 93 / 93 / 93\n`;
    masterMarkdown += `✦ **INTEGRITY**: Cryptographically Verifiable Offline Resilience Manual\n`;
    masterMarkdown += `✦ **GENERATED AT**: ${new Date().toUTCString()}\n`;
    masterMarkdown += `✦ **LICENSE**: Creative Commons Zero (CC0) / Unlicense / Public Domain\n\n`;
    masterMarkdown += `---\n\n`;

    FLAMEWORK_STRUCTURE.forEach(sec => {
      masterMarkdown += `\n# ========================================================\n`;
      masterMarkdown += `# ${sec.displayTitle}\n`;
      masterMarkdown += `# ${sec.description}\n`;
      masterMarkdown += `# ========================================================\n\n`;

      sec.files.forEach(f => {
        masterMarkdown += `\n## [FILE]: ${f.path}\n`;
        masterMarkdown += `### ${f.title}\n`;
        masterMarkdown += `*${f.summary}*\n\n`;
        if (f.actionChecklist && f.actionChecklist.length > 0) {
          masterMarkdown += `#### ACTION DIRECTIVES:\n`;
          f.actionChecklist.forEach((act, i) => {
            masterMarkdown += `- [${i + 1}] ${act}\n`;
          });
          masterMarkdown += `\n`;
        }
        masterMarkdown += f.content + `\n\n---\n`;
      });
    });

    const blob = new Blob([masterMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FLAMEWORK_MASTER_CODEX_${Date.now()}.md`;
    link.click();

    setExportMessage('✓ Master Markdown Book downloaded successfully!');
    setTimeout(() => setExportMessage(null), 4000);
    setIsExporting(false);
    addLog('ritual', `💾 Exported FLAMEWORK_MASTER_CODEX.md`);
  };

  // 3. Download Cryptographically Hardened .ZIP Archive with SHA256 checksums & OPEN_ME.html
  const handleDownloadZipArchive = async () => {
    setIsExporting(true);
    if (!blackoutMode) {
      ritualAudio.playConsecrationBurst();
    }

    try {
      // Generate cryptographic manifest & sha256 checksums
      const {
        manifestJson,
        manifestSha256Text,
        versionText,
        verifyMdText,
      } = await generateArchiveManifest();

      // Generate standalone offline html reader
      const standaloneHtml = generateStandaloneOfflineHtml();

      const zip = new JSZip();
      const root = zip.folder('FLAMEWORK');

      // Root verification files
      root?.file('OPEN_ME.html', standaloneHtml);
      root?.file('VERSION', versionText);
      root?.file('MANIFEST.json', JSON.stringify(manifestJson, null, 2));
      root?.file('MANIFEST.sha256', manifestSha256Text);
      root?.file('VERIFY.md', verifyMdText);
      root?.file(
        'README.md',
        `# FLAMEWORK // AUTONOMOUS RESILIENCE ARCHIVE\n\n` +
          `Generated: ${manifestJson.generated}\n` +
          `Archive Status: ${populatedDirectoriesCount} ACTIVE NODES // ${TOTAL_DEFINED_NODES} DEFINED\n` +
          `Total Files: ${totalFilesCount}\n` +
          `Master SHA-256: ${manifestJson.masterArchiveHash}\n\n` +
          `To browse the complete archive without internet or software, double-click: OPEN_ME.html\n` +
          `To verify integrity on Unix/macOS: sha256sum -c MANIFEST.sha256\n`
      );

      // Populate every directory with its genuine files
      FLAMEWORK_STRUCTURE.forEach(sec => {
        const folder = root?.folder(sec.folderName);
        sec.files.forEach(f => {
          let fileData = f.content;
          if (f.actionChecklist && f.actionChecklist.length > 0) {
            fileData += `\n\n## Action Directives Checklist:\n` + f.actionChecklist.map(a => `- [ ] ${a}`).join('\n');
          }
          folder?.file(f.name, fileData);
        });
      });

      // Generate zip blob
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = `FLAMEWORK_SOVEREIGN_ARCHIVE_${Date.now()}.zip`;
      link.click();

      // Only show confetti if NOT in blackout mode
      if (!blackoutMode) {
        try {
          confetti({
            particleCount: 90,
            spread: 90,
            origin: { y: 0.5 },
            colors: ['#f97316', '#fbbf24', '#ffffff', '#c084fc', '#10b981'],
          });
        } catch {}
      }

      setExportMessage(`✓ Packaged ${totalFilesCount} Files + SHA-256 Checksums + OPEN_ME.html into ZIP!`);
      setTimeout(() => setExportMessage(null), 5000);
      addLog('ritual', `📦 Packaged & Downloaded /FLAMEWORK ZIP archive with SHA-256 integrity layer`);
    } catch (err) {
      console.error(err);
      setExportMessage('Error creating ZIP archive.');
    } finally {
      setIsExporting(false);
    }
  };

  // 4. Download Full Programmatic JSON Database (.json)
  const handleDownloadJSONDatabase = () => {
    setIsExporting(true);
    if (!blackoutMode) {
      ritualAudio.playFrequencyTuneChime(963);
    }

    const fullArchive = {
      metadata: {
        title: 'FLAMEWORK // Sovereign Offline Codex & Resilience Operating System',
        version: '1.0.0-SOVEREIGN',
        consecration: '93 / 93 / 93',
        definedNodesCount: TOTAL_DEFINED_NODES,
        activeNodesCount: populatedDirectoriesCount,
        totalFilesCount,
        timestamp: new Date().toISOString(),
        license: 'CC0-1.0 / Public Domain / Unlicense',
        description:
          'Machine-readable offline text archive for human autonomy, mesh networking, mutual aid, and emergency resilience.',
      },
      sections: FLAMEWORK_STRUCTURE,
    };

    const jsonBlob = new Blob([JSON.stringify(fullArchive, null, 2)], {
      type: 'application/json',
    });
    const jsonUrl = URL.createObjectURL(jsonBlob);
    const jsonLink = document.createElement('a');
    jsonLink.href = jsonUrl;
    jsonLink.download = `FLAMEWORK_DATABASE_${Date.now()}.json`;
    jsonLink.click();

    setExportMessage('✓ Programmatic JSON Database exported!');
    setTimeout(() => setExportMessage(null), 4000);
    setIsExporting(false);
    addLog('cyber', `💾 Exported FLAMEWORK_DATABASE.json`);
  };

  // 5. Download Plaintext Survival Packet (.txt)
  const handleDownloadPlaintextPacket = () => {
    setIsExporting(true);
    if (!blackoutMode) {
      ritualAudio.playFrequencyTuneChime(528);
    }

    let txtContent = `================================================================================\n`;
    txtContent += `  /FLAMEWORK // EMERGENCY PLAINTEXT RESILIENCE PACKET\n`;
    txtContent += `  "If everything goes dark for awhile - what could be taught from the code itself?"\n`;
    txtContent += `  ARCHIVE: ${populatedDirectoriesCount} ACTIVE NODES // ${TOTAL_DEFINED_NODES} DEFINED | ${totalFilesCount} FILES\n`;
    txtContent += `  GENERATED: ${new Date().toUTCString()} | CONSECRATION: 93/93/93\n`;
    txtContent += `================================================================================\n\n`;

    FLAMEWORK_STRUCTURE.forEach(sec => {
      txtContent += `\n################################################################################\n`;
      txtContent += `>>> DIRECTORY: ${sec.displayTitle}\n`;
      txtContent += `################################################################################\n\n`;

      sec.files.forEach(f => {
        txtContent += `--------------------------------------------------------------------------------\n`;
        txtContent += `FILE: ${f.path}\n`;
        txtContent += `TITLE: ${f.title}\n`;
        txtContent += `--------------------------------------------------------------------------------\n`;
        txtContent += f.content + `\n\n`;
      });
    });

    const blob = new Blob([txtContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FLAMEWORK_EMERGENCY_PACKET_${Date.now()}.txt`;
    link.click();

    setExportMessage('✓ Plaintext Survival Sheet (.txt) downloaded!');
    setTimeout(() => setExportMessage(null), 4000);
    setIsExporting(false);
    addLog('ritual', `💾 Exported FLAMEWORK_EMERGENCY_PACKET.txt`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* SCREEN VIEW (HIDDEN IN PRINT) */}
      <div
        className={`flamework-screen-view relative mx-auto max-w-7xl px-4 sm:px-6 py-6 transition-colors ${
          blackoutMode
            ? 'bg-[#000000] text-emerald-400 font-mono select-text transition-none'
            : 'text-[#d4d4d8] duration-200'
        }`}
      >
        {/* Top Banner: Overview & Blackout Operational Switch */}
        <div
          className={`mb-6 rounded-2xl border p-5 sm:p-6 shadow-2xl ${
            blackoutMode
              ? 'border-emerald-500/60 bg-black text-emerald-400 shadow-none'
              : 'bg-[#0a0a0a]/95 border-white/10 backdrop-blur-md'
          }`}
          style={!blackoutMode ? { borderColor: activeThemeConfig.accentBorder, boxShadow: `0 0 30px ${activeThemeConfig.accentBg}` } : {}}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-orange-400">
                <Flame className={`h-4 w-4 ${!blackoutMode ? 'animate-pulse' : ''}`} />
                <span>/FLAMEWORK // AUTONOMOUS RESILIENCE ARCHIVE</span>
              </div>
              <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                <span>The Flamework Codex</span>
                {/* Truthful Dynamic Derived Counters: No Hardcoding */}
                <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded border border-orange-500/40 bg-orange-500/10 text-orange-400">
                  {populatedDirectoriesCount} ACTIVE NODES // {TOTAL_DEFINED_NODES} DEFINED • {totalFilesCount} FILES
                </span>
              </h1>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Operational Blackout Mode Switch */}
              <button
                onClick={() => setBlackoutMode(!blackoutMode)}
                className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-mono font-bold cursor-pointer ${
                  blackoutMode
                    ? 'border-emerald-400 bg-emerald-950/80 text-emerald-300 ring-2 ring-emerald-500/30'
                    : 'border-white/15 bg-white/5 text-white/70 hover:text-white hover:bg-white/10'
                }`}
                title="Strict operational blackout: kills audio, animations, confetti, and battery-draining effects"
              >
                <Moon className="h-3.5 w-3.5" />
                <span>{blackoutMode ? 'BLACKOUT: ACTIVE (NO FX / AUDIO OFF)' : 'BLACKOUT MODE'}</span>
              </button>

              {/* Print Clean Survival Manual */}
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-mono text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                title="Print clean black-and-white survival manual with zero terminal chrome"
              >
                <Printer className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">PRINT MANUAL</span>
              </button>
            </div>
          </div>

          {/* OFFLINE SURVIVAL DOWNLOAD STATION */}
          <div
            className={`mt-4 rounded-xl border p-4 sm:p-5 shadow-lg ${
              blackoutMode
                ? 'border-emerald-500/50 bg-black text-emerald-300'
                : 'border-orange-500/40 bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-purple-500/15'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-orange-300 uppercase tracking-wide">
                  <HardDrive className={`h-4 w-4 text-orange-400 ${!blackoutMode ? 'animate-bounce' : ''}`} />
                  <span>OFFLINE SURVIVAL DOWNLOAD STATION (SAVE TO USB / AIR-GAP STORAGE)</span>
                </div>
                <p className="text-xs text-white/70 mt-0.5 font-mono">
                  {populatedDirectoriesCount} directories • {totalFilesCount} files • SHA-256 Cryptographic Checksums
                </p>
              </div>

              {exportMessage && (
                <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-500/50 px-3 py-1.5 rounded-lg">
                  {exportMessage}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {/* 1. Complete ZIP Archive with SHA-256 manifest & OPEN_ME.html */}
              <button
                onClick={handleDownloadZipArchive}
                disabled={isExporting}
                className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-black px-3.5 py-3 font-mono text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
              >
                <Archive className="h-4 w-4 text-black shrink-0" />
                <span>ALL (.ZIP + SHA256)</span>
              </button>

              {/* 2. Standalone Offline Single-File HTML Reader */}
              <button
                onClick={handleDownloadOfflineHtmlReader}
                disabled={isExporting}
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 px-3.5 py-3 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                title="Single standalone HTML app: double-click on any USB to run with zero dependencies"
              >
                <FileCode className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>OFFLINE READER (.HTML)</span>
              </button>

              {/* 3. Master Markdown Book */}
              <button
                onClick={handleDownloadMasterMarkdown}
                disabled={isExporting}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white px-3.5 py-3 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <FileDown className="h-4 w-4 text-amber-400 shrink-0" />
                <span>MASTER BOOK (.MD)</span>
              </button>

              {/* 4. Emergency Plaintext ASCII */}
              <button
                onClick={handleDownloadPlaintextPacket}
                disabled={isExporting}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white px-3.5 py-3 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <FileText className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>EMERGENCY (.TXT)</span>
              </button>

              {/* 5. Raw Database JSON */}
              <button
                onClick={handleDownloadJSONDatabase}
                disabled={isExporting}
                className="flex items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 px-3.5 py-3 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Package className="h-4 w-4 text-purple-400 shrink-0" />
                <span>DATABASE (.JSON)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Explorer & Reader Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Explorer Tree */}
          <div
            className={`lg:col-span-4 rounded-2xl border p-4 shadow-xl flex flex-col h-[750px] ${
              blackoutMode
                ? 'border-emerald-500/40 bg-black text-emerald-400'
                : 'border-white/10 bg-[#0a0a0a]'
            }`}
          >
            {/* Search Box */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Filter nodes & files..."
                className="w-full rounded-xl border border-white/10 bg-white/5 pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/30 font-mono focus:outline-none focus:border-orange-500/50"
              />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/40 uppercase mb-2 px-1">
              <span>ROOT: /FLAMEWORK</span>
              <span>{filteredSections.length} DIRECTORIES</span>
            </div>

            {/* Tree View */}
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 font-mono text-xs custom-scrollbar">
              {filteredSections.map(section => {
                const isExpanded = !!expandedFolders[section.id];
                const isSectionActive = selectedSectionId === section.id;

                return (
                  <div key={section.id} className="rounded-lg border border-white/5 bg-white/[0.02] overflow-hidden">
                    {/* Folder Header */}
                    <button
                      onClick={() => toggleFolder(section.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-2 text-left cursor-pointer ${
                        isSectionActive
                          ? 'bg-orange-500/10 text-orange-300 font-bold'
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        {isExpanded ? (
                          <FolderOpen className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                        ) : (
                          <Folder className="h-3.5 w-3.5 text-orange-400/70 shrink-0" />
                        )}
                        <span className="truncate text-[11px]">{section.folderName}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[9px] text-white/30 bg-white/5 px-1.5 py-0.5 rounded">
                          {section.files.length}
                        </span>
                        {isExpanded ? (
                          <ChevronDown className="h-3.5 w-3.5 text-white/40" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-white/40" />
                        )}
                      </div>
                    </button>

                    {/* Files List */}
                    {isExpanded && (
                      <div className="bg-black/40 border-t border-white/5 py-1 pl-4 pr-1 space-y-0.5">
                        {section.files.map(file => {
                          const isFileActive = selectedFileId === file.id;
                          return (
                            <button
                              key={file.id}
                              onClick={() => handleSelectFile(section.id, file.id)}
                              className={`w-full flex items-center justify-between px-2 py-1.5 rounded-md text-left cursor-pointer ${
                                isFileActive
                                  ? 'bg-orange-500/20 text-orange-300 font-bold border border-orange-500/40 shadow-sm'
                                  : 'text-white/60 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 truncate">
                                <FileText className="h-3 w-3 shrink-0 text-white/40" />
                                <span className="truncate text-[11px]">{file.name}</span>
                              </div>
                              {file.offlinePriority === 'CRITICAL' && (
                                <span className="shrink-0 text-[8px] font-bold px-1 rounded bg-red-500/20 text-red-400 border border-red-500/30">
                                  CRIT
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Action Footer in Sidebar */}
            <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={handleDownloadOfflineHtmlReader}
                className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-mono text-[11px] font-bold cursor-pointer"
              >
                <FileCode className="h-3.5 w-3.5" />
                <span>SAVE OPEN_ME.HTML</span>
              </button>
            </div>
          </div>

          {/* Right Column: Markdown Document Viewer */}
          <div
            className={`lg:col-span-8 rounded-2xl border p-6 shadow-2xl flex flex-col h-[750px] overflow-hidden ${
              blackoutMode
                ? 'border-emerald-500/40 bg-black text-emerald-400'
                : 'border-white/10 bg-[#0a0a0a]'
            }`}
          >
            {activeFile ? (
              <>
                {/* Document Header */}
                <div className="border-b border-white/10 pb-4 mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-orange-400">
                      <Bookmark className="h-3 w-3" />
                      <span>{activeFile.path}</span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                      {activeFile.title}
                    </h2>
                    <p className="text-xs text-white/50 mt-0.5">{activeFile.summary}</p>
                  </div>

                  {/* Font Size & Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-0.5 text-[10px] font-mono">
                      <button
                        onClick={() => setFontSize('compact')}
                        className={`px-2 py-1 rounded cursor-pointer ${fontSize === 'compact' ? 'bg-white/20 text-white font-bold' : 'text-white/40'}`}
                      >
                        A-
                      </button>
                      <button
                        onClick={() => setFontSize('normal')}
                        className={`px-2 py-1 rounded cursor-pointer ${fontSize === 'normal' ? 'bg-white/20 text-white font-bold' : 'text-white/40'}`}
                      >
                        A
                      </button>
                      <button
                        onClick={() => setFontSize('large')}
                        className={`px-2 py-1 rounded cursor-pointer ${fontSize === 'large' ? 'bg-white/20 text-white font-bold' : 'text-white/40'}`}
                      >
                        A+
                      </button>
                    </div>

                    {/* Download this specific file */}
                    <button
                      onClick={handleDownloadActiveFile}
                      className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 text-xs font-mono text-white/80 hover:text-white cursor-pointer"
                      title="Download this single .md file"
                    >
                      <Download className="h-3.5 w-3.5 text-orange-400" />
                      <span>FILE</span>
                    </button>

                    {/* Copy Markdown */}
                    <button
                      onClick={handleCopyMarkdown}
                      className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 px-3 py-1.5 text-xs font-mono text-white cursor-pointer"
                    >
                      {copiedContent ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedContent ? 'COPIED' : 'COPY MD'}</span>
                    </button>
                  </div>
                </div>

                {/* Action Checklist (if available) */}
                {activeFile.actionChecklist && activeFile.actionChecklist.length > 0 && (
                  <div className="mb-4 rounded-xl border border-orange-500/30 bg-orange-500/10 p-3.5">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-orange-300 uppercase mb-2">
                      <Zap className="h-3.5 w-3.5 text-orange-400" />
                      <span>Immediate Action Directives:</span>
                    </div>
                    <ul className="space-y-1.5 font-mono text-xs text-white/80">
                      {activeFile.actionChecklist.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-orange-400 font-bold">[{idx + 1}]</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Markdown Content Pane */}
                <div
                  className={`flex-1 overflow-y-auto pr-3 font-sans leading-relaxed custom-scrollbar ${
                    fontSize === 'compact'
                      ? 'text-xs'
                      : fontSize === 'large'
                      ? 'text-base sm:text-lg'
                      : 'text-sm'
                  }`}
                >
                  <div className="prose prose-invert max-w-none space-y-4">
                    <pre className="p-4 rounded-xl bg-black/70 border border-white/10 font-mono text-xs text-white/90 overflow-x-auto whitespace-pre-wrap">
                      {activeFile.content}
                    </pre>
                  </div>

                  {/* Tags */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono text-white/40 uppercase mr-1">TAGS:</span>
                    {activeFile.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-white/70"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-white/40 font-mono text-xs">
                <FolderOpen className="h-8 w-8 mb-2 opacity-40" />
                <span>Select a file from the /FLAMEWORK directory</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DEDICATED CLEAN PRINTABLE MANUAL (ONLY VISIBLE ON @media print) */}
      <div className="flamework-print-manual hidden">
        <div style={{ fontFamily: 'monospace', color: '#000', backgroundColor: '#fff', padding: '20pt' }}>
          <div style={{ borderBottom: '2pt solid #000', paddingBottom: '12pt', marginBottom: '20pt' }}>
            <h1 style={{ fontSize: '20pt', fontWeight: 'bold', margin: '0 0 6pt 0' }}>
              FLAMEWORK // AUTONOMOUS RESILIENCE ARCHIVE
            </h1>
            <p style={{ fontSize: '10pt', margin: '2pt 0' }}>
              <strong>Status:</strong> {populatedDirectoriesCount} ACTIVE NODES // {TOTAL_DEFINED_NODES} DEFINED • {totalFilesCount} FILES
            </p>
            <p style={{ fontSize: '10pt', margin: '2pt 0' }}>
              <strong>Date Generated:</strong> {new Date().toUTCString()}
            </p>
            <p style={{ fontSize: '10pt', margin: '2pt 0' }}>
              <strong>Consecration:</strong> 93 / 93 / 93 • <strong>License:</strong> Creative Commons Zero (CC0) Public Domain
            </p>
          </div>

          <div style={{ marginBottom: '20pt' }}>
            <h2 style={{ fontSize: '14pt', borderBottom: '1pt solid #000', paddingBottom: '4pt', marginBottom: '10pt' }}>
              TABLE OF CONTENTS
            </h2>
            <ul style={{ listStyleType: 'none', paddingLeft: 0, fontSize: '10pt' }}>
              {FLAMEWORK_STRUCTURE.map(sec => (
                <li key={sec.id} style={{ marginBottom: '6pt' }}>
                  <strong>{sec.folderName}</strong>: {sec.description}
                  <ul style={{ paddingLeft: '15pt', marginTop: '2pt' }}>
                    {sec.files.map(f => (
                      <li key={f.id}>{f.name} — {f.title}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ borderTop: '2pt solid #000', paddingTop: '20pt' }}>
            {FLAMEWORK_STRUCTURE.map(sec => (
              <div key={sec.id} style={{ marginBottom: '30pt', pageBreakInside: 'avoid' }}>
                <h2 style={{ fontSize: '16pt', borderBottom: '1.5pt solid #000', paddingBottom: '4pt', marginBottom: '12pt' }}>
                  {sec.displayTitle}
                </h2>
                <p style={{ fontStyle: 'italic', fontSize: '10pt', marginBottom: '14pt' }}>{sec.description}</p>

                {sec.files.map(f => (
                  <div key={f.id} style={{ marginBottom: '24pt', pageBreakInside: 'avoid' }}>
                    <h3 style={{ fontSize: '12pt', fontWeight: 'bold', margin: '8pt 0 4pt 0' }}>
                      {f.path} — {f.title}
                    </h3>
                    <p style={{ fontSize: '9pt', color: '#444', marginBottom: '8pt' }}>{f.summary}</p>
                    <pre style={{ fontSize: '9pt', whiteSpace: 'pre-wrap', fontFamily: 'monospace', background: '#f5f5f5', padding: '10pt', border: '1pt solid #ddd' }}>
                      {f.content}
                    </pre>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop: '2pt solid #000', marginTop: '30pt', paddingTop: '15pt', fontSize: '10pt' }}>
            <p><strong>IF THIS IS YOUR ONLY COPY:</strong></p>
            <p>1. Preserve it.</p>
            <p>2. Duplicate it.</p>
            <p>3. Teach from it.</p>
            <p>4. Amend errors visibly.</p>
            <p>5. Never require permission to replicate it.</p>
          </div>
        </div>
      </div>
    </>
  );
};
