import { HeroSection } from '@/components/home/HeroSection';
import { StatsBanner } from '@/components/home/StatsBanner';
import { LiveMatchesGrid } from '@/components/home/LiveMatchesGrid';
import { mockMatches } from '@/lib/mockData';
import { motion } from 'framer-motion';

export default function Home() {
  // Filter for live and waiting matches
  const activeMatches = mockMatches.filter(m => m.status === 'live' || m.status === 'waiting');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HeroSection />
      <StatsBanner />
      <LiveMatchesGrid matches={activeMatches} />
    </motion.div>
  );
}
