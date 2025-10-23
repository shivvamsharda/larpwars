export interface Match {
  id: string;
  type: '1v1' | '1v1v1' | '1v1v1v1' | '1v1v1v1v1';
  entryAmount: number; // SOL
  duration: number; // seconds
  maxPlayers: number;
  currentPlayers: number;
  status: 'waiting' | 'live' | 'completed' | 'cancelled';
  startTime?: number; // Unix timestamp
  endTime?: number;
  potSize: number; // Total SOL in pot
  platformFee: number; // Percentage (5%)
  isPublic: boolean;
  creatorWallet: string;
  players: Player[];
  winner?: string | string[]; // Wallet address(es)
}

export interface Player {
  wallet: string;
  username: string;
  avatar?: string;
  battleWallet: string; // Generated wallet for this match
  startingBalance: number; // SOL
  currentBalance: number;
  percentGain: number;
  rank: number;
  portfolio: TokenHolding[];
  trades: Trade[];
}

export interface TokenHolding {
  symbol: string;
  name: string;
  amount: number;
  valueInSol: number;
  percentGain: number;
  percentOfPortfolio: number;
  logo?: string;
}

export interface Trade {
  id: string;
  type: 'buy' | 'sell';
  token: string;
  amount: number;
  priceInSol: number;
  timestamp: number;
  txSignature: string;
}

export interface LeaderboardEntry {
  rank: number;
  wallet: string;
  username: string;
  avatar?: string;
  totalBattles: number;
  wins: number;
  winRate: number;
  totalEarnings: number; // SOL
}

export type MatchType = '1v1' | '1v1v1' | '1v1v1v1' | '1v1v1v1v1';
export type MatchStatus = 'waiting' | 'live' | 'completed' | 'cancelled';
export type LeaderboardTimeframe = 'all-time' | 'weekly' | 'daily';
