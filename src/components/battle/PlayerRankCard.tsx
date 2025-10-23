import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Player } from '@/types';

interface PlayerRankCardProps {
  player: Player;
  isUser?: boolean;
}

export function PlayerRankCard({ player, isUser = false }: PlayerRankCardProps) {
  const getRankDisplay = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getBorderClass = () => {
    if (isUser) return 'border-cyan shadow-glow-cyan';
    if (player.rank === 1) return 'border-gold shadow-glow-gold';
    if (player.rank === 2) return 'border-silver shadow-glow-silver';
    if (player.rank === 3) return 'border-bronze shadow-glow-bronze';
    return 'border-slate';
  };

  const getBackgroundTint = () => {
    if (player.percentGain > 0) return 'bg-gradient-to-r from-mint-green/5 to-transparent';
    if (player.percentGain < 0) return 'bg-gradient-to-r from-arcade-red/5 to-transparent';
    return '';
  };

  return (
    <Card className={`${getBorderClass()} ${getBackgroundTint()} p-4 transition-all duration-300`}>
      <div className="flex items-center gap-4">
        {/* Rank */}
        <div className="text-2xl font-retro min-w-[60px] text-center">
          {getRankDisplay(player.rank)}
        </div>

        {/* Avatar & Username */}
        <div className="flex items-center gap-3 flex-1">
          <Avatar className="h-12 w-12">
            <AvatarImage src={player.avatar} alt={player.username} />
            <AvatarFallback>{player.username[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-sans font-medium text-ghost">{player.username}</div>
            {player.portfolio && player.portfolio.length > 0 && (
              <div className="text-xs text-ash">
                Top: {player.portfolio[0].symbol}
              </div>
            )}
          </div>
        </div>

        {/* Performance */}
        <div className="text-right">
          <div className={`text-2xl font-retro mb-1 flex items-center justify-end gap-2 ${
            player.percentGain >= 0 ? 'text-mint-green' : 'text-arcade-red'
          }`}>
            {player.percentGain >= 0 ? '+' : ''}{player.percentGain}%
            {player.percentGain >= 0 ? (
              <TrendingUp className="h-5 w-5" />
            ) : (
              <TrendingDown className="h-5 w-5" />
            )}
          </div>
          <div className="text-sm font-mono text-ghost">
            {player.currentBalance.toFixed(3)} SOL
          </div>
          <div className="text-xs text-ash">
            ${(player.currentBalance * 100).toFixed(2)}
          </div>
        </div>
      </div>
    </Card>
  );
}
