import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LeaderboardEntry, LeaderboardTimeframe } from '@/types';
import { useState } from 'react';

interface LeaderboardTableProps {
  players: LeaderboardEntry[];
  currentUserWallet?: string;
}

export function LeaderboardTable({ players, currentUserWallet }: LeaderboardTableProps) {
  const [timeframe, setTimeframe] = useState<LeaderboardTimeframe>('all-time');

  const getRankEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank.toString();
  };

  const getRankClass = (rank: number) => {
    if (rank === 1) return 'shadow-glow-gold';
    if (rank === 2) return 'shadow-glow-silver';
    if (rank === 3) return 'shadow-glow-bronze';
    return '';
  };

  return (
    <div className="space-y-6">
      {/* Timeframe Tabs */}
      <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as LeaderboardTimeframe)}>
        <TabsList className="bg-charcoal border border-slate">
          <TabsTrigger value="all-time" className="font-retro text-xs">
            ALL TIME
          </TabsTrigger>
          <TabsTrigger value="weekly" className="font-retro text-xs">
            THIS WEEK
          </TabsTrigger>
          <TabsTrigger value="daily" className="font-retro text-xs">
            TODAY
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Table */}
      <div className="rounded-lg border border-slate overflow-hidden">
        <Table>
          <TableHeader className="bg-charcoal">
            <TableRow className="border-slate hover:bg-charcoal">
              <TableHead className="font-sans font-bold text-ghost">#</TableHead>
              <TableHead className="font-sans font-bold text-ghost">Player</TableHead>
              <TableHead className="font-sans font-bold text-ghost text-right">Battles</TableHead>
              <TableHead className="font-sans font-bold text-ghost text-right">Win %</TableHead>
              <TableHead className="font-sans font-bold text-ghost text-right">Earnings</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {players.map((player) => (
              <TableRow
                key={player.wallet}
                className={`border-slate hover:bg-charcoal/50 transition-colors cursor-pointer ${
                  player.wallet === currentUserWallet ? 'bg-cyan/10 border-cyan' : ''
                } ${getRankClass(player.rank)}`}
              >
                <TableCell className="font-retro text-lg">
                  {getRankEmoji(player.rank)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={player.avatar} alt={player.username} />
                      <AvatarFallback>{player.username[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-sans font-medium text-ghost">{player.username}</div>
                      <div className="text-xs text-ash font-mono">
                        {player.wallet.substring(0, 4)}...{player.wallet.substring(player.wallet.length - 4)}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="font-mono text-ghost">{player.totalBattles}</div>
                  <div className="text-xs text-ash">{player.wins}W</div>
                </TableCell>
                <TableCell className="text-right">
                  <div className={`font-mono font-bold ${
                    player.winRate >= 60 ? 'text-mint-green' :
                    player.winRate >= 40 ? 'text-coral' :
                    'text-arcade-red'
                  }`}>
                    {player.winRate.toFixed(1)}%
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="font-mono font-bold text-ghost">
                    {player.totalEarnings.toFixed(2)} SOL
                  </div>
                  <div className="text-xs text-ash">
                    ${(player.totalEarnings * 100).toFixed(2)}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
