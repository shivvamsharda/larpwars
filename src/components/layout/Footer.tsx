import { Link } from 'react-router-dom';
import { Swords } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal border-t border-slate mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Swords className="h-5 w-5 text-arcade-red" />
              <span className="font-retro text-sm text-ghost">LARPWARS</span>
            </Link>
            <p className="text-ash text-sm leading-relaxed max-w-md">
              Competitive Solana memecoin trading platform. Prove your trading skills in head-to-head battles. Winner takes all.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans font-bold text-ghost mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/battles" className="text-ash hover:text-mint-green transition-colors text-sm">
                  Battles
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="text-ash hover:text-mint-green transition-colors text-sm">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-ash hover:text-mint-green transition-colors text-sm">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-sans font-bold text-ghost mb-4">Community</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-ash hover:text-mint-green transition-colors text-sm">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-ash hover:text-mint-green transition-colors text-sm">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="text-ash hover:text-mint-green transition-colors text-sm">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate mt-8 pt-6">
          <p className="text-ash text-center text-sm">
            © {currentYear} LARPWars. All rights reserved. Built on Solana.
          </p>
        </div>
      </div>
    </footer>
  );
}
