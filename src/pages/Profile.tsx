import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function Profile() {
  // Mock user data
  const user = {
    username: 'DegenerateApe',
    wallet: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DegenerateApe',
    stats: {
      totalBattles: 127,
      wins: 89,
      losses: 38,
      winRate: 70.1,
      totalEarnings: 847.5,
      rank: 1,
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="py-12"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-retro text-ghost text-center mb-12">
          PROFILE
        </h1>

        {/* Profile Header */}
        <Card className="bg-charcoal border-slate p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.avatar} alt={user.username} />
              <AvatarFallback className="text-2xl">{user.username[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-sans font-bold text-ghost mb-2">
                {user.username}
              </h2>
              <p className="text-ash font-mono text-sm mb-4">
                {user.wallet.substring(0, 8)}...{user.wallet.substring(user.wallet.length - 8)}
              </p>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Button variant="outline" className="border-cyan text-cyan hover:bg-cyan/10">
                  Edit Profile
                </Button>
                <Button variant="outline" className="border-ash text-ash">
                  Copy Wallet
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-charcoal border-slate p-6 text-center">
            <div className="text-3xl font-retro text-mint-green mb-2">
              #{user.stats.rank}
            </div>
            <div className="text-sm text-ash">Global Rank</div>
          </Card>

          <Card className="bg-charcoal border-slate p-6 text-center">
            <div className="text-3xl font-mono font-bold text-ghost mb-2">
              {user.stats.totalBattles}
            </div>
            <div className="text-sm text-ash">Total Battles</div>
          </Card>

          <Card className="bg-charcoal border-slate p-6 text-center">
            <div className="text-3xl font-mono font-bold text-mint-green mb-2">
              {user.stats.winRate}%
            </div>
            <div className="text-sm text-ash">Win Rate</div>
          </Card>

          <Card className="bg-charcoal border-slate p-6 text-center">
            <div className="text-3xl font-mono font-bold text-mint-green mb-2">
              {user.stats.wins}
            </div>
            <div className="text-sm text-ash">Wins</div>
          </Card>

          <Card className="bg-charcoal border-slate p-6 text-center">
            <div className="text-3xl font-mono font-bold text-arcade-red mb-2">
              {user.stats.losses}
            </div>
            <div className="text-sm text-ash">Losses</div>
          </Card>

          <Card className="bg-charcoal border-slate p-6 text-center">
            <div className="text-2xl font-mono font-bold text-ghost mb-2">
              {user.stats.totalEarnings} SOL
            </div>
            <div className="text-sm text-ash">Total Earnings</div>
          </Card>
        </div>

        {/* Battle History */}
        <Card className="bg-charcoal border-slate p-6">
          <h3 className="font-sans font-bold text-ghost text-xl mb-4">Battle History</h3>
          <div className="text-center py-8">
            <p className="text-ash">No battles yet. Time to prove yourself!</p>
            <Button className="mt-4 bg-arcade-red hover:bg-arcade-red/90 text-ghost font-bold">
              Join a Battle
            </Button>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
