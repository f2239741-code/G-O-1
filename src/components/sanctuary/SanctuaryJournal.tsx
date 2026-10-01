import React, { useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { BookOpen, Trash2, Download, Search, Sparkles, Calendar, Tag } from 'lucide-react';

export const SanctuaryJournal: React.FC = () => {
  const { journalEntries, deleteJournalEntry } = useUserStore();
  const { addLog } = useTerminalStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(journalEntries[0]?.id || null);

  const filtered = journalEntries.filter(
    e =>
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.prophecy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.spreadType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeEntry = journalEntries.find(e => e.id === selectedEntryId) || filtered[0];

  const handleExportAll = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(journalEntries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `lucifera_tome_chronicle_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addLog('cyber', '✦ Tome Chronicle exported to JSON successfully.');
  };

  const handleDelete = (id: string) => {
    deleteJournalEntry(id);
    addLog('cyber', '✧ Chronicle entry dissolved.');
  };

  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-6 text-[#d4d4d8]">
      <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-orange-400">
              <BookOpen className="h-3.5 w-3.5" />
              <span>THE PERSONAL TOME CHRONICLE // OFFLINE PERSISTENCE</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Sanctuary Divination Chronicle
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/60">
              Your preserved Tarot readings, direct Oracle decrees, and spiritual reflections.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportAll}
              disabled={journalEntries.length === 0}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-white/80 hover:bg-white/10 transition-colors disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5 text-orange-400" />
              <span>EXPORT ALL TOME ({journalEntries.length})</span>
            </button>
          </div>
        </div>

        {/* Search filter bar */}
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          <Search className="h-4 w-4 text-white/40" />
          <input
            type="text"
            placeholder="Search through past prophecies, cards, or inquiries..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-transparent font-mono text-xs text-white placeholder:text-white/30 outline-none"
          />
        </div>
      </div>

      {journalEntries.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-12 text-center text-white/40">
          <BookOpen className="mx-auto h-10 w-10 text-white/20 mb-3" />
          <h3 className="font-serif text-lg font-semibold text-white/80">The Chronicle is Empty</h3>
          <p className="mt-1 text-xs text-white/50 max-w-sm mx-auto">
            Cast a Tarot spread or consult the Ember Oracle, then click "Save to Tome" to record your readings here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List column */}
          <div className="space-y-2.5 lg:col-span-1 max-h-[600px] overflow-y-auto pr-1">
            {filtered.map(entry => {
              const isSelected = activeEntry?.id === entry.id;
              return (
                <div
                  key={entry.id}
                  onClick={() => setSelectedEntryId(entry.id)}
                  className={`group cursor-pointer rounded-lg border p-4 transition-all ${
                    isSelected
                      ? 'border-orange-500 bg-orange-950/20 text-white shadow-[0_0_10px_rgba(249,115,22,0.15)]'
                      : 'border-white/10 bg-[#0a0a0a] text-white/70 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-white/40 mb-1">
                    <span className="flex items-center gap-1 text-orange-400">
                      <Calendar className="h-3 w-3" />
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                    <span className="truncate max-w-[100px]">{entry.spreadType}</span>
                  </div>

                  <h4 className="font-serif font-bold text-sm text-white line-clamp-1">
                    {entry.title}
                  </h4>

                  <p className="mt-1 text-xs text-white/50 line-clamp-2 leading-relaxed">
                    {entry.prophecy.replace(/[*#_]/g, '')}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {entry.tags.slice(0, 2).map((t, i) => (
                        <span key={i} className="rounded bg-white/5 border border-white/5 px-1.5 py-0.5 text-[9px] font-mono text-white/60">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        handleDelete(entry.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 rounded p-1 text-white/40 hover:text-red-400 transition-opacity"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed view */}
          <div className="lg:col-span-2 rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
            {activeEntry ? (
              <div>
                <div className="flex items-start justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-orange-400">
                      <span>{activeEntry.spreadType}</span>
                      <span>•</span>
                      <span>{new Date(activeEntry.timestamp).toLocaleString()}</span>
                    </div>
                    <h2 className="mt-1 font-serif text-2xl font-bold text-white">{activeEntry.title}</h2>
                  </div>

                  <button
                    onClick={() => handleDelete(activeEntry.id)}
                    className="flex items-center gap-1 rounded border border-red-500/20 bg-red-950/20 px-3 py-1.5 text-xs font-mono text-red-400 hover:bg-red-900/30 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>

                {/* Cards included */}
                {activeEntry.cards.length > 0 && (
                  <div className="my-4 rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="font-mono text-xs text-orange-400 mb-1.5">ARCANA MATRIX INCLUDED:</div>
                    <div className="flex flex-wrap gap-2">
                      {activeEntry.cards.map((c, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 rounded border border-white/10 bg-black/40 px-2.5 py-1 text-xs font-medium text-white/90"
                        >
                          <Sparkles className="h-3 w-3 text-orange-400" />
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Prophecy content */}
                <div className="mt-6 max-h-[420px] overflow-y-auto pr-2 whitespace-pre-wrap font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
                  {activeEntry.prophecy}
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-white/40">Select an entry from the list to read.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
