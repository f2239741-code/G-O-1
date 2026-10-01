import React, { useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { STAKING_TIERS } from '../../lib/web3/ignisEngine';
import { Flame, Sparkles, Check, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

export const IgnisTokenBalance: React.FC = () => {
  const { user, claimFaucet, stakeIgnis } = useUserStore();
  const { addLog } = useTerminalStore();

  const [isClaiming, setIsClaiming] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState<number | null>(null);
  const [isStaking, setIsStaking] = useState(false);

  const handleClaim = async () => {
    setIsClaiming(true);
    const amount = await claimFaucet();
    setIsClaiming(false);
    setClaimSuccess(amount);
    setTimeout(() => setClaimSuccess(null), 4000);

    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#ec4899', '#38bdf8'],
      });
    } catch {
      // fallback
    }
  };

  const handleStake = async (required: number, tierName: typeof user.tier) => {
    if (user.ignisBalance < required) {
      addLog('warn', `Insufficient $IGNIS balance (${user.ignisBalance}) to consecrate ${required} for ${tierName}`);
      return;
    }
    setIsStaking(true);
    const ok = await stakeIgnis(required, tierName);
    setIsStaking(false);
    if (ok) {
      addLog('ritual', `✦ Successfully ascended to ${tierName} with ${required} $IGNIS dedicated in Sanctuary Vault.`);
      try {
        confetti({
          particleCount: 60,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#a855f7', '#fbbf24', '#f59e0b'],
        });
      } catch {
        // fallback
      }
    }
  };

  return (
    <div className="relative mx-auto max-w-5xl px-4 sm:px-6 py-6 text-[#d4d4d8]">
      {/* Top Header Card */}
      <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-orange-400">
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              <span>CEREMONIAL ESSENCE // SOVEREIGN FLAMEWORK</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
              $IGNIS Sanctuary Hearth & Focus
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/60">
              $IGNIS is an internal ceremonial spark representing creative focus and personal ritual dedication.
            </p>
          </div>

          {/* Balance Block */}
          <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
            <div>
              <div className="font-mono text-[10px] text-white/50 uppercase tracking-wider">AVAILABLE SPARKS</div>
              <div className="font-mono text-2xl sm:text-3xl font-black text-white">
                {user.ignisBalance} <span className="text-xs font-normal text-orange-400">$IGNIS</span>
              </div>
              <div className="text-[11px] text-white/50">
                Dedicated: <strong className="text-white">{user.stakedIgnis || 0} $IGNIS</strong> (Tier: {user.tier})
              </div>
            </div>

            <button
              onClick={handleClaim}
              disabled={isClaiming}
              className="flex flex-col items-center justify-center rounded bg-orange-600 px-3.5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-black shadow-[0_0_12px_rgba(249,115,22,0.3)] hover:bg-orange-500 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Gift className="h-3.5 w-3.5 mb-0.5" />
              <span>{isClaiming ? 'GATHERING...' : 'IGNITE SPARKS (+50)'}</span>
            </button>
          </div>
        </div>

        {claimSuccess && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs font-mono text-emerald-300">
            <Check className="h-4 w-4 text-emerald-400" />
            <span>Successfully gathered +{claimSuccess} $IGNIS sparks into your sanctuary hearth.</span>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-white/40 pt-2">
          <span>Sanctuary Mode: <strong className="text-orange-400">Non-Financial Ceremonial Sparks</strong></span>
          <span>Core Access: <strong className="text-emerald-400">All Divination & Canons 100% Free</strong></span>
        </div>
      </div>

      {/* Dedication Tiers */}
      <div className="mb-6">
        <h2 className="mb-4 font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-orange-400" />
          <span>Inner Dedication Tiers</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STAKING_TIERS.map(t => {
            const isCurrent = user.tier.toLowerCase() === t.id || (t.id === 'mortal' && user.tier === 'Mortal');
            const canAfford = user.ignisBalance >= t.requiredStake;

            return (
              <div
                key={t.id}
                className={`relative flex flex-col justify-between rounded-lg border p-5 transition-all ${
                  isCurrent
                    ? 'border-orange-500 bg-orange-950/20 shadow-[0_0_15px_rgba(249,115,22,0.15)]'
                    : 'border-white/10 bg-[#0a0a0a] hover:border-white/20'
                }`}
              >
                {isCurrent && (
                  <span className="absolute -top-2.5 right-4 rounded bg-orange-600 px-2 py-0.5 text-[9px] font-mono font-bold text-black uppercase tracking-wider">
                    Current Tier
                  </span>
                )}

                <div>
                  <div className="font-mono text-xs text-orange-400 font-semibold">{t.badge}</div>
                  <h3 className="mt-1 font-serif text-lg font-bold text-white">{t.name}</h3>
                  <div className="mt-2 font-mono text-xl font-black text-white">
                    {t.requiredStake} <span className="text-xs font-normal text-white/50">$IGNIS Dedicated</span>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs text-white/70">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>Focus resonance: +{t.dailyYield} / cycle</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>Harmonic intensity: {t.divinationMultiplier}x</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>Tarot Spreads: Unconditionally Open</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  {isCurrent ? (
                    <div className="text-center font-mono text-xs font-bold text-orange-400 py-2">
                      ✦ ACTIVATED & ALIGNED
                    </div>
                  ) : (
                    <button
                      onClick={() => handleStake(t.requiredStake, t.name.split(' ')[0] as typeof user.tier)}
                      disabled={isStaking || !canAfford}
                      className="w-full rounded border border-white/10 bg-white/5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-white hover:border-orange-500 hover:text-orange-400 transition-all disabled:opacity-40 cursor-pointer"
                    >
                      {canAfford ? `Dedicate ${t.requiredStake} $IGNIS` : 'Insufficient $IGNIS'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
