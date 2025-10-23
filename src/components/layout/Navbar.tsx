import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Swords, Menu } from 'lucide-react';

export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: '/battles', label: 'Battles' },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/how-it-works', label: 'How It Works' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-charcoal border-b border-slate crt-overlay">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Swords className="h-6 w-6 text-arcade-red" />
            <span className="font-retro text-lg text-ghost">LARPWARS</span>
            <Swords className="h-6 w-6 text-arcade-red" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative font-sans text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-mint-green'
                    : 'text-ash hover:text-ghost'
                }`}
              >
                {link.label}
                {isActive(link.to) && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-mint-green" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/create-battle">
              <Button className="bg-arcade-red hover:bg-arcade-red/90 text-ghost font-bold shadow-glow-red hover:shadow-glow-red-strong">
                Create Battle
              </Button>
            </Link>
            <Button variant="outline" className="border-cyan text-cyan hover:bg-cyan/10">
              Connect Wallet
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6 text-ghost" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-charcoal border-slate">
              <div className="flex flex-col gap-6 mt-8">
                {/* Mobile Logo */}
                <Link
                  to="/"
                  className="flex items-center gap-2 justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Swords className="h-5 w-5 text-arcade-red" />
                  <span className="font-retro text-sm text-ghost">LARPWARS</span>
                  <Swords className="h-5 w-5 text-arcade-red" />
                </Link>

                {/* Mobile Navigation Links */}
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className={`font-sans text-base font-medium py-2 px-4 rounded transition-colors ${
                        isActive(link.to)
                          ? 'bg-mint-green/10 text-mint-green'
                          : 'text-ash hover:text-ghost hover:bg-slate/50'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Actions */}
                <div className="flex flex-col gap-3 mt-4">
                  <Link to="/create-battle" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-arcade-red hover:bg-arcade-red/90 text-ghost font-bold shadow-glow-red">
                      Create Battle
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full border-cyan text-cyan hover:bg-cyan/10"
                  >
                    Connect Wallet
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
