import { StakingTierConfig } from '../../types/web3';
import { generateRandomHash } from '../utils';

export const STAKING_TIERS: StakingTierConfig[] = [
  {
    id: 'mortal',
    name: 'Mortal Seeker',
    requiredStake: 0,
    dailyYield: 0,
    divinationMultiplier: 1.0,
    badge: '✧ Novice',
    exclusiveSpreads: ['single_arcana'],
  },
  {
    id: 'initiate',
    name: 'Initiate of the Spark',
    requiredStake: 50,
    dailyYield: 2.5,
    divinationMultiplier: 1.25,
    badge: '✦ Initiate',
    exclusiveSpreads: ['single_arcana', 'trinity_past_present_future'],
  },
  {
    id: 'adept',
    name: 'Cyber-Adept',
    requiredStake: 250,
    dailyYield: 15.0,
    divinationMultiplier: 1.75,
    badge: '⍟ Adept',
    exclusiveSpreads: ['single_arcana', 'trinity_past_present_future', 'elemental_pentagram'],
  },
  {
    id: 'hierophant',
    name: 'Sacred Hierophant',
    requiredStake: 1000,
    dailyYield: 80.0,
    divinationMultiplier: 2.5,
    badge: '⚡ Hierophant',
    exclusiveSpreads: ['single_arcana', 'trinity_past_present_future', 'elemental_pentagram', 'celtic_cross'],
  },
  {
    id: 'grand_magus',
    name: 'Grand Magus of Lucifera',
    requiredStake: 5000,
    dailyYield: 450.0,
    divinationMultiplier: 4.0,
    badge: '⌘ Grand Magus',
    exclusiveSpreads: ['single_arcana', 'trinity_past_present_future', 'elemental_pentagram', 'celtic_cross'],
  },
];

export function calculateTierFromStake(stakedAmount: number): StakingTierConfig {
  if (stakedAmount >= 5000) return STAKING_TIERS[4];
  if (stakedAmount >= 1000) return STAKING_TIERS[3];
  if (stakedAmount >= 250) return STAKING_TIERS[2];
  if (stakedAmount >= 50) return STAKING_TIERS[1];
  return STAKING_TIERS[0];
}

export function generateMockWeb3TxReceipt(
  type: 'faucet_claim' | 'divination_burn' | 'tier_stake' | 'unstake' | 'sanctum_offering',
  amount: number,
  address?: string
) {
  return {
    hash: generateRandomHash(64),
    blockNumber: Math.floor(62000000 + Math.random() * 500000),
    type,
    amount,
    from: address || '0x4f3e...b789',
    to: '0x7F4118991244fF4cD63d59648F19BfCEE9d6AcD3',
    gasUsed: Math.floor(45000 + Math.random() * 20000),
    timestamp: new Date().toISOString(),
    status: 'confirmed' as const,
  };
}
