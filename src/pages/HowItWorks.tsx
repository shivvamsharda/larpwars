import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Swords, Clock, Trophy, Shield } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Swords className="h-12 w-12 text-arcade-red" />,
      title: 'Create or Join a Battle',
      description: 'Choose your entry amount (SOL) and battle format (1v1 up to 1v1v1v1v1). Join an existing battle or create your own.'
    },
    {
      icon: <Clock className="h-12 w-12 text-coral" />,
      title: 'Trade Memecoins',
      description: 'When the battle starts, you get a fresh wallet funded with your entry. Trade Solana memecoins to maximize your gains during the time limit.'
    },
    {
      icon: <Trophy className="h-12 w-12 text-mint-green" />,
      title: 'Winner Takes All',
      description: 'When time runs out, the trader with the highest percentage gain wins the entire pot (minus a small platform fee).'
    },
    {
      icon: <Shield className="h-12 w-12 text-cyan" />,
      title: 'Fair & Transparent',
      description: 'All battles are on-chain. Every trade is verifiable. No hidden mechanics. Pure skill-based competition.'
    },
  ];

  const faqs = [
    {
      q: 'What happens if there\'s a tie?',
      a: 'In case of a tie, the pot is split equally among the tied players.'
    },
    {
      q: 'Can I withdraw during a battle?',
      a: 'No. Once a battle starts, all funds are locked until the timer ends. Choose wisely!'
    },
    {
      q: 'What is the platform fee?',
      a: 'LARPWars takes a 5% fee from each pot to maintain the platform and fund development.'
    },
    {
      q: 'Which tokens can I trade?',
      a: 'You can trade any Solana memecoin available on major DEXs. The system automatically tracks your portfolio value.'
    },
  ];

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
          HOW IT WORKS
        </h1>
        <p className="text-lg text-ash text-center mb-16 max-w-2xl mx-auto">
          Competitive trading made simple. Here's everything you need to know.
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-charcoal border-slate p-6 h-full hover:border-cyan transition-all duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">{step.icon}</div>
                  <h3 className="font-sans font-bold text-ghost text-lg mb-3">
                    {step.title}
                  </h3>
                  <p className="text-ash text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-retro text-ghost text-center mb-8">FAQ</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-charcoal border-slate p-6">
                <h3 className="font-sans font-bold text-mint-green text-lg mb-2">
                  {faq.q}
                </h3>
                <p className="text-ash leading-relaxed">
                  {faq.a}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
