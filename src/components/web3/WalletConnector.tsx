import React, { useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { POLYGON_CHAINS } from '../../lib/web3/polygonConfig';
import { formatAddress } from '../../lib/utils';
import { Wallet, Check, X, Shield, ExternalLink, Zap } from 'lucide-react';

interface WalletConnectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WalletConnector: React.FC<WalletConnectorProps> = ({ isOpen, onClose }) => {
  const { user, updateUser } = useUserStore();
  const { addLog } = useTerminalStore();
  const [activeChain, setActiveChain] = useState<'POLYGON_MAINNET' | 'POLYGON_AMOY'>('POLYGON_MAINNET');
  const [connectingProvider, setConnectingProvider] = useState<string | null>(null);

  if (!isOpen) return null;

  const providers = [
    { id: 'metamask', name: 'MetaMask', icon: '🦊', desc: 'Polygon PoS & Injected Browser Web3' },
    { id: 'phantom', name: 'Phantom', icon: '👻', desc: 'Multi-chain Sol / Polygon key' },
    { id: 'walletconnect', name: 'WalletConnect v2', icon: '🔗', desc: 'Scan with mobile ledger' },
    { id: 'sanctum_injected', name: 'Lucifera Injected Key', icon: '⚡', desc: 'Sanctum Cryptographic Sovereign Key' },
  ];

  const handleConnect = async (providerId: string) => {
    setConnectingProvider(providerId);
    setTimeout(() => {
      const generatedAddress = `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;
      updateUser({ walletAddress: generatedAddress });
      addLog('cyber', `✦ Wallet connected via ${providerId.toUpperCase()}: ${formatAddress(generatedAddress)}`);
      setConnectingProvider(null);
      onClose();
    }, 800);
  };

  const handleDisconnect = () => {
    updateUser({ walletAddress: undefined });
    addLog('cyber', `✧ Wallet disconnected`);
    onClose();
  };

  return (
    <div
      id="wallet-connector-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-white/10 bg-[#0a0a0a] p-6 text-[#d4d4d8] shadow-2xl"
        onClick={e => e.stopPropagation()}
        style={{
          boxShadow: '0 0 45px rgba(249, 115, 22, 0.15)',
        }}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 font-serif text-lg font-bold text-white">
            <Wallet className="h-4 w-4 text-orange-400" />
            <span>Connect Web3 Sovereign Key</span>
          </div>
          <button onClick={onClose} className="rounded border border-white/10 bg-white/5 p-1 text-white/50 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Network Selection */}
        <div className="mt-4">
          <label className="text-[11px] font-mono text-white/40 uppercase mb-1.5 block">POLYGON NETWORK MATRIX:</label>
          <div className="grid grid-cols-2 gap-2">
            {(['POLYGON_MAINNET', 'POLYGON_AMOY'] as const).map(cKey => (
              <button
                key={cKey}
                onClick={() => setActiveChain(cKey)}
                className={`flex items-center justify-between rounded border p-2.5 text-xs font-mono transition-all cursor-pointer ${
                  activeChain === cKey
                    ? 'border-orange-500 bg-orange-950/30 text-orange-300 font-bold'
                    : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white'
                }`}
              >
                <span>{POLYGON_CHAINS[cKey].chainName}</span>
                {activeChain === cKey && <Check className="h-3.5 w-3.5 text-orange-400" />}
              </button>
            ))}
          </div>
        </div>

        {/* Current status */}
        {user.walletAddress && (
          <div className="mt-4 rounded border border-white/10 bg-white/5 p-3 text-xs font-mono">
            <div className="flex items-center justify-between text-orange-400">
              <span className="flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" /> ACTIVE LINK
              </span>
              <button
                onClick={handleDisconnect}
                className="text-[11px] text-red-400 hover:underline"
              >
                Disconnect
              </button>
            </div>
            <div className="mt-1 font-bold text-white truncate">{user.walletAddress}</div>
          </div>
        )}

        {/* Providers list */}
        <div className="mt-4 space-y-2">
          {providers.map(p => (
            <button
              key={p.id}
              onClick={() => handleConnect(p.id)}
              disabled={!!connectingProvider}
              className="flex w-full items-center justify-between rounded border border-white/10 bg-white/5 p-3 text-left transition-all hover:border-orange-500/50 hover:bg-white/10 group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{p.icon}</span>
                <div>
                  <div className="font-semibold text-xs sm:text-sm text-white group-hover:text-orange-300">{p.name}</div>
                  <div className="text-[11px] text-white/40">{p.desc}</div>
                </div>
              </div>
              <Zap className="h-4 w-4 text-white/30 group-hover:text-orange-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
