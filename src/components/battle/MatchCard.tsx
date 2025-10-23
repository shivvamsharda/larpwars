import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { Link } from 'react-router-dom';
import { Match } from '@/types';

interface MatchCardProps {
  match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
  const matchTypeColors = {
    '1v1': 'bg-arcade-red',
    '1v1v1': 'bg-coral',
    '1v1v1v1': 'bg-cyan',
    '1v1v1v1v1': 'bg-mint-green'
  };

  const getPlayerDisplay = (type: string) => {
    const playerCount = {
      '1v1': '2P',
      '1v1v1': '3P',
      '1v1v1v1': '4P',
      '1v1v1v1v1': '5P'
    };
    return playerCount[type as keyof typeof playerCount] || type;
  };

  const statusConfig = {
    live: {
      dot: 'bg-arcade-red',
      pulse: 'animate-pulse',
      label: 'LIVE'
    },
    waiting: {
      dot: 'bg-coral',
      pulse: '',
      label: 'WAITING'
    },
    completed: {
      dot: 'bg-ash',
      pulse: '',
      label: 'ENDED'
    },
    cancelled: {
      dot: 'bg-ash',
      pulse: '',
      label: 'CANCELLED'
    }
  };

  const getTimeElapsedPercent = () => {
    if (!match.startTime || !match.endTime) return 0;
    const now = Date.now();
    const total = match.endTime - match.startTime;
    const elapsed = now - match.startTime;
    return Math.min(100, Math.max(0, (elapsed / total) * 100));
  };

  const getTimeRemaining = () => {
    if (!match.endTime) return null;
    const remaining = match.endTime - Date.now();
    if (remaining <= 0) return 'Ended';
    return formatDistanceToNow(match.endTime, { addSuffix: false });
  };

  const leader = match.players && match.players.length > 0
    ? match.players.reduce((prev, current) =>
        (current.percentGain > prev.percentGain) ? current : prev
      )
    : null;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card className="relative overflow-hidden bg-charcoal border-slate hover:border-cyan transition-all duration-300 hover:shadow-glow-cyan h-full flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <Badge className={`${matchTypeColors[match.type]} text-xs font-retro uppercase`}>
              {getPlayerDisplay(match.type)}
            </Badge>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${statusConfig[match.status].dot} ${statusConfig[match.status].pulse}`} />
              <span className="text-xs font-retro uppercase text-ash">
                {statusConfig[match.status].label}
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 flex-1 flex flex-col">
          {/* Entry Amount */}
          <div className="text-center">
            <div className="text-3xl font-retro text-ghost mb-1">
              💰 {match.entryAmount} SOL
            </div>
            <div className="text-sm text-ash">ENTRY</div>
          </div>

          {/* Countdown Timer - Fixed height section */}
          <div className="text-center min-h-[60px] flex flex-col justify-center">
            {match.status === 'live' && match.endTime ? (
              <>
                <div className="text-xl font-retro text-coral">
                  ⏱️ {getTimeRemaining()}
                </div>
                <Progress value={getTimeElapsedPercent()} className="mt-2 h-1" />
              </>
            ) : (
              <div className="text-sm text-ash italic">
                {match.status === 'waiting' ? 'Battle starting soon' : 'Battle ended'}
              </div>
            )}
          </div>

          {/* Leader Info - Fixed height section */}
          <div className="min-h-[76px] flex flex-col justify-center">
            {leader && match.status === 'live' ? (
              <div className="flex items-center gap-3 p-3 rounded bg-deep-space border border-slate">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={leader.avatar} alt={leader.username} />
                  <AvatarFallback>{leader.username[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="text-sm font-sans text-ghost">{leader.username}</div>
                  <div className={`text-lg font-mono font-bold flex items-center gap-1 ${
                    leader.percentGain >= 0 ? 'text-mint-green' : 'text-arcade-red'
                  }`}>
                    {leader.percentGain >= 0 ? '+' : ''}{leader.percentGain}%
                    {leader.percentGain >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-sm text-ash italic">
                {match.status === 'waiting' ? 'Waiting for players' : 'No leader data'}
              </div>
            )}
          </div>

          {/* Spacer to push button to bottom */}
          <div className="flex-1"></div>

          {/* Players Count */}
          <div className="text-center text-sm text-ash">
            Players: {match.currentPlayers}/{match.maxPlayers}
          </div>

          {/* Action Button */}
          <Link to={`/battles/${match.id}`} className="block">
            {match.status === 'live' || match.status === 'completed' ? (
              <Button variant="outline" className="w-full border-cyan text-cyan hover:bg-cyan/10">
                🎥 SPECTATE
              </Button>
            ) : match.status === 'waiting' ? (
              <Button className="w-full bg-arcade-red hover:bg-arcade-red/90 shadow-glow-red hover:shadow-glow-red-strong text-ghost font-bold">
                JOIN BATTLE
              </Button>
            ) : (
              <Button variant="outline" className="w-full border-ash text-ash" disabled>
                CANCELLED
              </Button>
            )}
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
