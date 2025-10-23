import { Button } from '@/components/ui/button';
import { Swords } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 retro-grid opacity-50" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 container mx-auto px-4 text-center"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <Swords className="h-12 w-12 md:h-16 md:w-16 text-arcade-red" />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-retro text-ghost">
            LARPWARS
          </h1>
          <Swords className="h-12 w-12 md:h-16 md:w-16 text-arcade-red" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-2xl font-sans font-bold text-mint-green mb-8 max-w-3xl mx-auto"
        >
          PROVE YOUR TRADING SKILLS. WINNER TAKES ALL.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-base md:text-lg font-sans text-ash mb-12 max-w-2xl mx-auto"
        >
          Compete head-to-head in timed Solana memecoin trading battles. Put your SOL where your mouth is.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/create-battle">
            <Button
              size="lg"
              className="bg-arcade-red hover:bg-arcade-red/90 text-ghost font-bold text-lg px-8 py-6 shadow-glow-red hover:shadow-glow-red-strong"
            >
              CREATE BATTLE
            </Button>
          </Link>
          <Link to="/battles">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-cyan text-cyan hover:bg-cyan/10 font-bold text-lg px-8 py-6"
            >
              VIEW LIVE MATCHES
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
