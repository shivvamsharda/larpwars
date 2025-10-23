import { useParams } from 'react-router-dom';
import { PlayerRankCard } from '@/components/battle/PlayerRankCard';
import { PortfolioPanel } from '@/components/battle/PortfolioPanel';
import { CountdownTimer } from '@/components/battle/CountdownTimer';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockMatches } from '@/lib/mockData';
import { motion } from 'framer-motion';

export default function MatchDetail() {
  const { matchId } = useParams();
  const match = mockMatches.find(m => m.id === matchId);

  if (!match) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-retro text-ghost mb-4">MATCH NOT FOUND</h1>
        <p className="text-ash">The battle you're looking for doesn't exist.</p>
      </div>
    );
  }

  const sortedPlayers = [...(match.players || [])].sort((a, b) => a.rank - b.rank);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="py-12"
    >
      {/* Header */}
      <div className="sticky top-16 z-40 bg-charcoal/95 backdrop-blur-sm border-b border-slate py-4 mb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-retro text-2xl text-ghost">{match.type} BATTLE</span>
              {match.status === 'live' && (
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-arcade-red animate-pulse" />
                  <span className="font-retro text-sm text-arcade-red">LIVE</span>
                </span>
              )}
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-sm text-ash">POT SIZE</div>
                <div className="text-xl font-mono font-bold text-mint-green">
                  {match.potSize} SOL
                </div>
              </div>
              {match.endTime && match.status === 'live' && (
                <div className="text-center">
                  <div className="text-sm text-ash">TIME LEFT</div>
                  <CountdownTimer targetTime={match.endTime} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-6">
          {/* Rankings */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-retro text-xl text-ghost mb-4">RANKINGS</h2>
            {sortedPlayers.map((player) => (
              <PlayerRankCard key={player.wallet} player={player} />
            ))}
            {sortedPlayers.length === 0 && (
              <Card className="bg-charcoal border-slate p-8 text-center">
                <p className="text-ash">No players yet</p>
              </Card>
            )}
          </div>

          {/* Portfolio */}
          <div className="lg:col-span-3">
            <h2 className="font-retro text-xl text-ghost mb-4">YOUR PORTFOLIO</h2>
            <PortfolioPanel
              totalValue={1}
              startValue={1}
              percentGain={0}
              holdings={[]}
              recentTrades={[]}
            />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <Tabs defaultValue="rankings" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-charcoal border border-slate mb-6">
              <TabsTrigger value="rankings" className="font-retro text-xs">
                RANKINGS
              </TabsTrigger>
              <TabsTrigger value="portfolio" className="font-retro text-xs">
                MY PORTFOLIO
              </TabsTrigger>
            </TabsList>
            <TabsContent value="rankings" className="space-y-4">
              {sortedPlayers.map((player) => (
                <PlayerRankCard key={player.wallet} player={player} />
              ))}
            </TabsContent>
            <TabsContent value="portfolio">
              <PortfolioPanel
                totalValue={1}
                startValue={1}
                percentGain={0}
                holdings={[]}
                recentTrades={[]}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </motion.div>
  );
}
