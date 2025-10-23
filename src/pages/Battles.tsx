import { LiveMatchesGrid } from '@/components/home/LiveMatchesGrid';
import { mockMatches } from '@/lib/mockData';
import { motion } from 'framer-motion';

export default function Battles() {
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
          BATTLES
        </h1>
        <p className="text-lg text-ash text-center mb-12 max-w-2xl mx-auto">
          Join an existing battle or create your own. May the best trader win.
        </p>
      </div>

      <LiveMatchesGrid matches={mockMatches} />
    </motion.div>
  );
}
