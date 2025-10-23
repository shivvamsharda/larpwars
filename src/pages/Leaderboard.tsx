import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { mockLeaderboard } from '@/lib/mockData';
import { motion } from 'framer-motion';

export default function Leaderboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="py-12"
    >
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-retro text-ghost text-center mb-4">
          LEADERBOARD
        </h1>
        <p className="text-lg text-ash text-center mb-12 max-w-2xl mx-auto">
          The best traders in LARPWars. Can you make it to the top?
        </p>

        <div className="max-w-5xl mx-auto">
          <LeaderboardTable players={mockLeaderboard} />
        </div>
      </div>
    </motion.div>
  );
}
