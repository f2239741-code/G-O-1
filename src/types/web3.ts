export type WalletProvider = 'metamask' | 'phantom' | 'walletconnect' | 'sanctum_injected' | 'coinbase';

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  chainId: number;
  networkName: string;
  providerType: WalletProvider | null;
  maticBalance: string;
  ignisBalance: number;
  stakedBalance: number;
  pendingRewards: number;
  lastUpdated: number;
}

export interface IgnisTransaction {
  hash: string;
  type: 'faucet_claim' | 'divination_burn' | 'tier_stake' | 'unstake' | 'sanctum_offering';
  amount: number;
  timestamp: string;
  status: 'confirmed' | 'pending' | 'failed';
  blockNumber: number;
  memo?: string;
}

export interface StakingTierConfig {
  id: string;
  name: string;
  requiredStake: number;
  dailyYield: number; // in $IGNIS
  divinationMultiplier: number;
  badge: string;
  exclusiveSpreads: string[];
}
