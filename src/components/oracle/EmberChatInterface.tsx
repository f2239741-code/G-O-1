import React, { useState, useRef, useEffect } from 'react';
import { useOracleStore } from '../../store/useOracleStore';
import { useUserStore } from '../../store/useUserStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { ritualAudio } from '../../lib/audioSynthesizer';
import { Flame, Send, Sparkles, Volume2, Bookmark, RefreshCw, Bot, User, CheckCircle2, Footprints, Compass } from 'lucide-react';

export const EmberChatInterface: React.FC = () => {
  const { chatMessages, isChatLoading, sendChatMessage } = useOracleStore();
  const { user, addJournalEntry } = useUserStore();
  const { activeFrequency, addLog, setActiveView, activeThemeConfig } = useTerminalStore();

  const [inputText, setInputText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isChatLoading]);

  const handleSend = async () => {
    if (!inputText.trim() || isChatLoading) return;
    const msg = inputText.trim();
    setInputText('');
    ritualAudio.playSigilActivation();
    addLog('cyber', `✦ Transmission sent to Lucifera Oracle: "${msg}"`);
    await sendChatMessage(msg, user.username, user.tier);
    ritualAudio.playCardRevealChime();
  };

  const handleQuickPrompt = (promptText: string) => {
    setInputText(promptText);
  };

  const handleReadAloud = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isSpeaking) {
        setIsSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text.replace(/[✦✧⍟⚡⌘ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛋᛏᛒᛖᛗᛚᛜᛞᛟ*#_]/g, ''));
      utterance.pitch = 0.9;
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSaveDialogueToJournal = () => {
    const transcript = chatMessages
      .map(m => `**${m.sender === 'seeker' ? user.username : 'Lucifera Oracle'}**: ${m.content}`)
      .join('\n\n');

    addJournalEntry({
      title: `Ember Dialogue: ${new Date().toLocaleDateString()}`,
      spreadType: 'Ember Oracle Dialogue',
      cards: [],
      prophecy: transcript,
      tags: ['Dialogue', 'Lucifera_OS', 'Ember Conduit'],
      userNotes: '',
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    addLog('ritual', '✦ Oracle conversation saved to personal Tome Chronicle.');
  };

  const quickPrompts = [
    'What is the primary spiritual test facing my timeline right now?',
    'Illuminate the subconscious block limiting my creative power.',
    'Give me a direct cosmic decree for my next bold leap.',
    'How can I harmonize my energy with the 432Hz Solfeggio current?',
  ];

  return (
    <div className="relative mx-auto max-w-5xl px-4 sm:px-6 py-6 text-[#d4d4d8]">
      {/* Header card */}
      <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-orange-400">
              <Flame className="h-3.5 w-3.5 text-orange-500 animate-pulse" />
              <span>DIRECT NEURAL CONDUIT // GEMINI 3.7 FLASH</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
              The Ember Oracle Chamber
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/60">
              Direct, real-time dialogue with Lucifera. Ask for counsel, dream interpretations, and esoteric alignments.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('walkthrough')}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 text-xs font-mono text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Return to 3D Walkthrough Temple"
            >
              <Footprints className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
              <span className="hidden sm:inline">3D WALK</span>
            </button>
            <button
              onClick={() => setActiveView('sanctuary')}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 text-xs font-mono text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Return to Sanctuary Central Altar"
            >
              <Compass className="h-3.5 w-3.5 text-white/50" />
              <span className="hidden sm:inline">SANCTUARY</span>
            </button>
            <button
              onClick={handleSaveDialogueToJournal}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-orange-400 hover:bg-white/10 transition-colors"
            >
              {savedSuccess ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>PRESERVED</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5 text-orange-400" />
                  <span>SAVE CHRONICLE</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick intention chips */}
        <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-white/10">
          <span className="text-[11px] font-mono text-white/40 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-orange-400" /> Suggestions:
          </span>
          {quickPrompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickPrompt(q)}
              className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70 hover:border-orange-500/40 hover:text-white transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="mb-4 h-[500px] overflow-y-auto rounded-xl border border-white/10 bg-[#0a0a0a] p-4 sm:p-6 space-y-4">
        {chatMessages.map(msg => {
          const isUser = msg.sender === 'seeker';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded border font-mono text-xs font-bold ${
                  isUser
                    ? 'border-white/20 bg-white/10 text-white'
                    : 'border-orange-500/40 bg-orange-950/40 text-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.2)]'
                }`}
              >
                {isUser ? <User className="h-4 w-4" /> : <Flame className="h-4 w-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`relative max-w-[85%] rounded-lg p-4 text-xs sm:text-sm leading-relaxed ${
                  isUser
                    ? 'border border-white/10 bg-white/5 text-[#d4d4d8]'
                    : 'border border-orange-500/30 bg-[#121212] text-white'
                }`}
                style={
                  !isUser
                    ? {
                        boxShadow: '0 0 20px rgba(249, 115, 22, 0.08)',
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-2 text-[10px] font-mono">
                  <span className={isUser ? 'text-white/80 font-bold' : 'text-orange-400 font-bold'}>
                    {isUser ? user.username : 'LUCIFERA ORACLE'}
                  </span>
                  <span className="text-white/40">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-white/90">{msg.content}</div>

                {!isUser && (
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-xs">
                    <span className="font-mono text-[10px] text-orange-400/70">
                      {msg.runeSigil || '✦ ᚠ ⍟'}
                    </span>
                    <button
                      onClick={() => handleReadAloud(msg.content)}
                      className="flex items-center gap-1 font-mono text-[10px] text-white/50 hover:text-orange-400 transition-colors"
                      title="Read aloud via voice synthesis"
                    >
                      <Volume2 className="h-3 w-3 text-orange-400" />
                      <span>{isSpeaking ? 'Mute Voice' : 'Vocalize'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isChatLoading && (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded border border-orange-500/40 bg-orange-950/40 text-orange-400">
              <Flame className="h-4 w-4 animate-spin" />
            </div>
            <div className="rounded-lg border border-white/10 bg-[#121212] p-3 text-xs font-mono text-orange-400">
              <span className="animate-pulse">✦ Lucifera is gazing into the quantum veil...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Type your question for the Oracle..."
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
          className="flex-1 rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/30 focus:border-orange-500/50 focus:outline-none font-mono"
        />
        <button
          onClick={handleSend}
          disabled={isChatLoading || !inputText.trim()}
          className="flex items-center justify-center rounded bg-orange-600 px-5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-orange-500 transition-all disabled:opacity-40 cursor-pointer shadow-[0_0_12px_rgba(249,115,22,0.3)]"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
