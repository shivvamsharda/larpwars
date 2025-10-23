# LARPWars UI/UX Implementation Prompt for Claude

## Project Overview

Build a modern, professional web application for **LARPWars** - a Solana-based competitive memecoin trading platform where 2-5 players battle head-to-head in timed trading competitions. Winner takes all (or pot splits in case of ties).

---

## Technical Stack Requirements

### Core Technologies
- **React 18+** with TypeScript
- **Vite** as build tool
- **React Router DOM** for routing
- **Tailwind CSS** for styling
- **shadcn/ui** component library (use shadcn MCP tool to add components)

### Required shadcn Components
Use the shadcn MCP tool to add these components before building:

```bash
# Core Components
- button
- card
- badge
- avatar
- dialog
- dropdown-menu
- tabs
- table
- progress
- separator
- skeleton
- toast (sonner)
- tooltip
- sheet
- alert
- input
- label
- select
- form
```

### Additional Libraries
```json
{
  "@solana/web3.js": "latest",
  "@solana/wallet-adapter-react": "latest",
  "@solana/wallet-adapter-react-ui": "latest",
  "@solana/wallet-adapter-wallets": "latest",
  "@tanstack/react-query": "^5.0.0",
  "react-router-dom": "^6.20.0",
  "date-fns": "^3.0.0",
  "recharts": "^2.10.0",
  "framer-motion": "^11.0.0",
  "lucide-react": "latest",
  "zustand": "^4.4.0",
  "sonner": "^1.0.0"
}
```

---

## Design System & Aesthetic

### Visual Theme: Retro Gaming Arcade Meets Modern Finance

**Core Aesthetic:**
- 1980s/90s arcade fighting games (Street Fighter, Mortal Kombat) meets modern trading terminal
- Pixelated elements, CRT scanlines, neon glow effects with clean execution
- Professional, premium feel - NOT amateurish
- Futuristic but grounded in retro gaming nostalgia

### Color Palette (Configure in tailwind.config.js)

**NO PURPLE, NO BLUE, NO YELLOW**

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'arcade-red': {
          DEFAULT: '#FF3366',
          50: '#FFE5EC',
          100: '#FFB3C6',
          200: '#FF8099',
          300: '#FF4D73',
          400: '#FF1A4D',
          500: '#FF3366',
          600: '#E6003D',
          700: '#B30030',
          800: '#800023',
          900: '#4D0015',
        },
        'mint-green': {
          DEFAULT: '#00FF88',
          50: '#E6FFF4',
          100: '#B3FFE0',
          200: '#80FFCC',
          300: '#4DFFB8',
          400: '#1AFFA4',
          500: '#00FF88',
          600: '#00E67A',
          700: '#00B35F',
          800: '#008044',
          900: '#004D29',
        },
        'coral': {
          DEFAULT: '#FF6B35',
          50: '#FFF0E9',
          100: '#FFD4BE',
          200: '#FFB893',
          300: '#FF9C68',
          400: '#FF843D',
          500: '#FF6B35',
          600: '#E6521C',
          700: '#B33F16',
          800: '#802C10',
          900: '#4D1A09',
        },
        'cyan': {
          DEFAULT: '#00D9FF',
          50: '#E6F9FF',
          100: '#B3EEFF',
          200: '#80E3FF',
          300: '#4DD8FF',
          400: '#1ACDFF',
          500: '#00D9FF',
          600: '#00C2E6',
          700: '#0097B3',
          800: '#006C80',
          900: '#00414D',
        },
        
        // Neutral Colors
        'deep-space': '#0A0E27',
        'charcoal': '#1A1F3A',
        'slate': '#2D3455',
        'ash': '#8B8FA3',
        'ghost': '#F0F2F5',
        
        // Special Colors
        'gold': '#FFD700',
        'silver': '#C0C0C0',
        'bronze': '#CD7F32',
      },
      fontFamily: {
        'retro': ['"Press Start 2P"', 'cursive'],
        'sans': ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-red': '0 0 20px rgba(255, 51, 102, 0.4)',
        'glow-red-strong': '0 0 30px rgba(255, 51, 102, 0.6)',
        'glow-green': '0 0 20px rgba(0, 255, 136, 0.4)',
        'glow-cyan': '0 0 15px rgba(0, 217, 255, 0.3)',
        'glow-gold': '0 0 25px rgba(255, 215, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
}
```

### Typography System

**Google Fonts to Import:**
```html
<!-- In index.html -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
```

**Typography Classes (create in globals.css):**
```css
/* Headings - Retro Style */
.text-retro-xl {
  @apply font-retro text-4xl leading-tight tracking-wider uppercase;
}

.text-retro-lg {
  @apply font-retro text-2xl leading-tight tracking-wider uppercase;
}

.text-retro-md {
  @apply font-retro text-lg leading-tight tracking-wider uppercase;
}

.text-retro-sm {
  @apply font-retro text-sm leading-tight tracking-wider uppercase;
}

/* Body Text - Modern */
.text-body-lg {
  @apply font-sans text-lg leading-relaxed;
}

.text-body {
  @apply font-sans text-base leading-relaxed;
}

.text-body-sm {
  @apply font-sans text-sm leading-relaxed;
}

/* Data/Numbers - Monospace */
.text-data-lg {
  @apply font-mono text-xl font-medium tabular-nums;
}

.text-data {
  @apply font-mono text-base font-medium tabular-nums;
}

.text-data-sm {
  @apply font-mono text-sm font-medium tabular-nums;
}
```

---

## Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn components
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── battle/
│   │   ├── MatchCard.tsx
│   │   ├── MatchLobby.tsx
│   │   ├── LiveDashboard.tsx
│   │   ├── PlayerRankCard.tsx
│   │   ├── PortfolioPanel.tsx
│   │   └── CountdownTimer.tsx
│   ├── leaderboard/
│   │   └── LeaderboardTable.tsx
│   └── wallet/
│       └── WalletButton.tsx
├── pages/
│   ├── Home.tsx
│   ├── Battles.tsx
│   ├── MatchDetail.tsx
│   ├── Leaderboard.tsx
│   ├── Profile.tsx
│   └── HowItWorks.tsx
├── lib/
│   ├── solana.ts            # Solana utilities
│   ├── utils.ts             # General utilities
│   └── api.ts               # API calls
├── hooks/
│   ├── useWallet.ts
│   ├── useMatch.ts
│   └── useCountdown.ts
├── context/
│   └── WalletProvider.tsx
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

---

## Routing Structure (React Router)

```tsx
// App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Battles from './pages/Battles';
import MatchDetail from './pages/MatchDetail';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import HowItWorks from './pages/HowItWorks';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="battles" element={<Battles />} />
          <Route path="battles/:matchId" element={<MatchDetail />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="how-it-works" element={<HowItWorks />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

---

## Component Specifications

### 1. Layout Components

#### Navbar.tsx
```tsx
import { Button } from '@/components/ui/button';
import { WalletButton } from '@/components/wallet/WalletButton';
import { Link, useLocation } from 'react-router-dom';
import { Sword } from 'lucide-react';

// Features:
// - Sticky top navigation (sticky top-0 z-50)
// - Dark background with CRT scanline effect
// - Logo: "LARPWARS" in retro font with crossed swords icon
// - Nav links: Battles, Leaderboard, Tournaments, How It Works
// - Active link highlighted with mint-green underline
// - Wallet connect button (top-right)
// - "Create Battle" CTA button (arcade-red background)
// - Mobile: Hamburger menu (use Sheet component from shadcn)
```

#### Layout.tsx
```tsx
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

// Features:
// - Wrapper with deep-space background
// - Optional: Animated grid background (CSS)
// - CRT scanline overlay effect
// - Main content area with min-height
// - Toast notifications (Sonner)
```

### 2. Battle Components

#### MatchCard.tsx (For Battles List)
```tsx
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';

// Props interface:
interface MatchCardProps {
  matchId: string;
  matchType: '1v1' | '1v1v1' | '1v1v1v1' | '1v1v1v1v1';
  entryAmount: number; // in SOL
  status: 'live' | 'waiting' | 'completed';
  timeRemaining: number; // in seconds
  currentPlayers: number;
  maxPlayers: number;
  leader?: {
    username: string;
    percentGain: number;
  };
}

// Design:
// - Card with charcoal background
// - Match type badge (top-left): Different colors per type
//   - 1v1: arcade-red
//   - 1v1v1: coral
//   - 1v1v1v1: cyan
//   - 1v1v1v1v1: mint-green
// - Status indicator (top-right):
//   - Live: Pulsing red dot
//   - Waiting: Orange dot
//   - Completed: Gray dot
// - Entry amount: Large, centered, with SOL icon
// - Countdown timer: retro font, changes color when < 1 hour
// - Progress bar showing time elapsed
// - Leader info: Avatar + username + % gain with green/red color
// - Players count: "2/5 players"
// - CTA button: "JOIN" (primary) or "SPECTATE" (secondary)
// - Hover: Card lifts slightly with glow effect
```

#### MatchLobby.tsx (Waiting Room)
```tsx
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Copy, Users } from 'lucide-react';

// Props:
interface MatchLobbyProps {
  matchId: string;
  entryAmount: number;
  duration: string; // "1H", "12H", "24H"
  maxPlayers: number;
  currentPlayers: Player[];
  isCreator: boolean;
  onStartEarly: () => void;
  onCancel: () => void;
  inviteLink: string;
}

// Design:
// - Central card with large title "BATTLE ROYALE" (retro font)
// - Match details: Entry, Duration, Max Players (horizontal row)
// - Status: "WAITING FOR PLAYERS" with pulsing animation
// - Player grid: Show avatars for joined players
//   - Ready players: Green checkmark, glow effect
//   - Empty slots: Dashed border, "WAITING..." text
// - Actions (creator only):
//   - [START EARLY (X/Y)] button (disabled if < 2 players)
//   - [CANCEL] button (outline)
// - [COPY INVITE LINK] button with copy icon
// - Optional: Lobby chat section at bottom
```

#### LiveDashboard.tsx (Active Match View)
```tsx
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PlayerRankCard from './PlayerRankCard';
import PortfolioPanel from './PortfolioPanel';
import CountdownTimer from './CountdownTimer';

// Props:
interface LiveDashboardProps {
  matchId: string;
  matchType: string;
  potSize: number;
  timeRemaining: number;
  rankings: PlayerRanking[];
  userWallet: string;
  portfolio: Portfolio;
  recentTrades: Trade[];
}

// Layout:
// DESKTOP (2-column):
// - Header: Match type | Pot size | Countdown timer (sticky)
// - Left column (40%): Player rankings (scrollable)
// - Right column (60%): User's portfolio
//
// MOBILE (stacked):
// - Header (sticky)
// - Tabs: "Rankings" | "My Portfolio"
// - Content switches based on active tab
//
// Real-time updates:
// - Use React Query with polling (every 5 seconds)
// - Animate value changes (CountUp effect)
// - Flash green/red on gain/loss
```

#### PlayerRankCard.tsx
```tsx
import { Card } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';

// Props:
interface PlayerRankCardProps {
  rank: number;
  username: string;
  percentGain: number;
  portfolioValue: number; // in SOL
  usdValue: number;
  topHolding?: {
    symbol: string;
    value: number;
  };
  isUser?: boolean;
}

// Design:
// - Rank emoji/number: 🥇 for 1st, 🥈 for 2nd, 🥉 for 3rd, else number
// - Username with avatar
// - HUGE % gain: retro font, green if positive, red if negative
// - Portfolio value: Large, with USD underneath (smaller)
// - Top holding: Token symbol + value
// - Borders:
//   - 1st place: Gold glow
//   - 2nd place: Silver glow
//   - 3rd place: Bronze glow
//   - User's card: Cyan highlight
//   - Others: Standard slate border
// - Background tint: Green for gains, red for losses (subtle)
```

#### PortfolioPanel.tsx
```tsx
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';

// Props:
interface PortfolioPanelProps {
  totalValue: number;
  startValue: number;
  percentGain: number;
  holdings: TokenHolding[];
  recentTrades: Trade[];
}

// Design:
// - Header: Total portfolio value (large)
// - Gain/loss indicator: Green/red with arrow icon
// - Holdings list: Each holding as a card
//   - Token logo + symbol
//   - Amount + value in SOL
//   - % gain/loss with color coding
//   - Progress bar showing % of portfolio
//   - Sort by: Value (descending)
// - Recent trades section:
//   - List of last 5-10 trades
//   - "Bought $BONK 1.2 SOL @ 12:15"
//   - Scrollable if many trades
```

#### CountdownTimer.tsx
```tsx
import { useEffect, useState } from 'react';

// Props:
interface CountdownTimerProps {
  targetTime: Date | number; // Unix timestamp or Date
  onComplete?: () => void;
}

// Design:
// - Display format: "HH:MM:SS"
// - Retro font (Press Start 2P)
// - Color transitions:
//   - > 1 hour: ash (gray)
//   - < 1 hour: coral (orange)
//   - < 5 minutes: arcade-red with pulse animation
// - Animation: Gentle pulse when < 1 hour, rapid pulse when < 5 min
// - When reaches 0: Trigger onComplete callback
```

### 3. Home Page Components

#### HeroSection.tsx
```tsx
import { Button } from '@/components/ui/button';
import { Swords } from 'lucide-react';

// Design:
// - Full-width section with animated retro grid background
// - CRT scanline overlay
// - Center-aligned content:
//   - Logo: ⚔️ LARPWARS ⚔️ (retro font, huge)
//   - Tagline: "PROVE YOUR TRADING SKILLS. WINNER TAKES ALL."
//   - Two CTAs:
//     - [CREATE BATTLE] (primary, arcade-red)
//     - [VIEW LIVE MATCHES] (secondary, outlined cyan)
// - Background: Animated particles (optional, using framer-motion)
// - Height: 60vh on desktop, 50vh on mobile
```

#### LiveMatchesGrid.tsx
```tsx
import MatchCard from '@/components/battle/MatchCard';

// Design:
// - Section title: "LIVE BATTLES" (retro font)
// - Grid layout:
//   - Desktop: 3 columns
//   - Tablet: 2 columns
//   - Mobile: 1 column
// - Show 6-9 live matches
// - Load more button at bottom
// - Empty state: "No live battles. Create one!"
```

#### StatsBanner.tsx
```tsx
// Design:
// - Horizontal scrolling ticker (infinite loop)
// - Background: charcoal with slight glow
// - Content format:
//   "💰 $2.3M TOTAL VOLUME  •  ⚔️ 1,247 BATTLES TODAY  •  🏆 TOP TRADER: DegenerateApe +847%  •  "
// - Retro font, mint-green color
// - Auto-scrolls right-to-left
// - On hover: Pause animation
```

### 4. Leaderboard Components

#### LeaderboardTable.tsx
```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar } from '@/components/ui/avatar';

// Props:
interface LeaderboardTableProps {
  players: LeaderboardEntry[];
  currentUserWallet?: string;
  timeframe: 'all-time' | 'weekly' | 'daily';
}

// Design:
// - Tabs for timeframe: ALL TIME | THIS WEEK | TODAY
// - Table columns:
//   - Rank (#)
//   - Player (avatar + username)
//   - Battles
//   - Win %
//   - Total Earnings (SOL)
// - Top 3 rows: Medal emojis (🥇🥈🥉) + glow effects
// - User's row: Highlighted with cyan border
// - Hover: Row background changes
// - Click row: Navigate to player profile
// - Pagination or infinite scroll for large lists
```

### 5. Utility Components

#### WalletButton.tsx
```tsx
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

// Design:
// - Custom styled wallet button
// - Uses Solana wallet adapter
// - Connected state: Shows truncated wallet address
// - Disconnected state: "CONNECT WALLET"
// - Dropdown on click: Wallet options, disconnect, copy address
// - Style matches overall theme (arcade-red when connected)
```

#### CreateMatchDialog.tsx
```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

// Props:
interface CreateMatchDialogProps {
  onCreateMatch: (config: MatchConfig) => void;
}

// Form fields:
// 1. Entry Amount (SOL)
//    - Input with SOL icon
//    - Presets: 0.5, 1, 2, 5 SOL (clickable buttons)
// 2. Duration
//    - Select dropdown: 1H, 4H, 12H, 24H
// 3. Max Players
//    - Select dropdown: 2, 3, 4, 5
// 4. Privacy
//    - Toggle: Public / Private
//    - If private: Show "Invite only" badge
// 
// - Preview: Shows pot size, platform fee
// - [CREATE BATTLE] button (disabled until valid)
// - Wallet connection check
```

---

## Global Styles & Effects

### CRT Scanline Effect (globals.css)
```css
/* Subtle CRT scanline overlay */
.crt-overlay {
  position: relative;
  overflow: hidden;
}

.crt-overlay::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.15),
    rgba(0, 0, 0, 0.15) 1px,
    transparent 1px,
    transparent 2px
  );
  pointer-events: none;
  z-index: 1;
  animation: scanline 8s linear infinite;
}

@keyframes scanline {
  0% {
    transform: translateY(-10%);
  }
  100% {
    transform: translateY(10%);
  }
}
```

### Retro Grid Background (globals.css)
```css
.retro-grid {
  background-color: #0A0E27;
  background-image: 
    linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 217, 255, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: grid-scroll 20s linear infinite;
}

@keyframes grid-scroll {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 50px 50px;
  }
}
```

### Glow Effects (globals.css)
```css
.glow-green {
  box-shadow: 0 0 20px rgba(0, 255, 136, 0.4);
  transition: box-shadow 0.3s ease;
}

.glow-green:hover {
  box-shadow: 0 0 30px rgba(0, 255, 136, 0.6);
}

.glow-red {
  box-shadow: 0 0 20px rgba(255, 51, 102, 0.4);
}

.glow-gold {
  box-shadow: 0 0 25px rgba(255, 215, 0, 0.5);
}

.glow-cyan {
  box-shadow: 0 0 15px rgba(0, 217, 255, 0.3);
}
```

---

## Responsive Design Breakpoints

Use Tailwind's default breakpoints:
```
sm: 640px   (tablet portrait)
md: 768px   (tablet landscape)  
lg: 1024px  (desktop)
xl: 1280px  (large desktop)
2xl: 1536px (extra large)
```

### Mobile-First Approach
```tsx
// Example: MatchCard responsive layout
<Card className="
  flex flex-col         // Mobile: stacked
  md:flex-row          // Tablet+: horizontal
  gap-4 p-4
  md:gap-6 md:p-6      // Larger spacing on bigger screens
">
  <div className="
    w-full              // Mobile: full width
    md:w-2/3            // Desktop: 2/3 width
  ">
    {/* Content */}
  </div>
</Card>
```

### Mobile Navigation
```tsx
// Use Sheet component for mobile menu
<Sheet>
  <SheetTrigger asChild>
    <Button variant="ghost" size="icon" className="md:hidden">
      <Menu className="h-6 w-6" />
    </Button>
  </SheetTrigger>
  <SheetContent side="right" className="w-[300px]">
    {/* Navigation links */}
  </SheetContent>
</Sheet>
```

---

## Animation Guidelines (Framer Motion)

### Page Transitions
```tsx
import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export default function Page() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
    >
      {/* Page content */}
    </motion.div>
  );
}
```

### Card Hover Effects
```tsx
<motion.div
  whileHover={{ y: -4, scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  transition={{ duration: 0.2 }}
>
  <Card>
    {/* Card content */}
  </Card>
</motion.div>
```

### Number Count Up Effect
```tsx
import { useSpring, animated } from '@react-spring/web';

function AnimatedNumber({ value }: { value: number }) {
  const props = useSpring({ number: value, from: { number: 0 } });
  
  return (
    <animated.span>
      {props.number.to(n => n.toFixed(2))}
    </animated.span>
  );
}
```

### Success Confetti (on match win)
```tsx
import confetti from 'canvas-confetti';

const triggerConfetti = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#FF3366', '#00FF88', '#00D9FF', '#FF6B35']
  });
};
```

---

## Accessibility Requirements

### Keyboard Navigation
```tsx
// All interactive elements must be keyboard accessible
<Button
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Click me
</Button>
```

### Focus Indicators
```css
/* globals.css */
*:focus-visible {
  outline: 2px solid #00D9FF;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(0, 217, 255, 0.2);
}
```

### ARIA Labels
```tsx
// Example: Icon-only button
<Button aria-label="Copy invite link">
  <Copy className="h-4 w-4" />
</Button>

// Example: Live region for updates
<div aria-live="polite" aria-atomic="true">
  Portfolio value: {value} SOL
</div>
```

### Alt Text for Images
```tsx
<Avatar>
  <AvatarImage src={user.avatar} alt={`${user.username}'s avatar`} />
  <AvatarFallback>{user.username[0]}</AvatarFallback>
</Avatar>
```

---

## State Management Patterns

### Match State (Zustand)
```tsx
// stores/matchStore.ts
import { create } from 'zustand';

interface MatchStore {
  currentMatch: Match | null;
  matches: Match[];
  setCurrentMatch: (match: Match) => void;
  updateMatch: (matchId: string, updates: Partial<Match>) => void;
}

export const useMatchStore = create<MatchStore>((set) => ({
  currentMatch: null,
  matches: [],
  setCurrentMatch: (match) => set({ currentMatch: match }),
  updateMatch: (matchId, updates) =>
    set((state) => ({
      matches: state.matches.map((m) =>
        m.id === matchId ? { ...m, ...updates } : m
      ),
    })),
}));
```

### Real-Time Updates (React Query)
```tsx
// hooks/useMatchData.ts
import { useQuery } from '@tanstack/react-query';

export function useMatchData(matchId: string) {
  return useQuery({
    queryKey: ['match', matchId],
    queryFn: () => fetchMatchData(matchId),
    refetchInterval: 5000, // Poll every 5 seconds
    enabled: !!matchId,
  });
}
```

---

## Type Definitions

```typescript
// types/index.ts

export interface Match {
  id: string;
  type: '1v1' | '1v1v1' | '1v1v1v1' | '1v1v1v1v1';
  entryAmount: number; // SOL
  duration: number; // seconds
  maxPlayers: number;
  currentPlayers: number;
  status: 'waiting' | 'live' | 'completed' | 'cancelled';
  startTime?: number; // Unix timestamp
  endTime?: number;
  potSize: number; // Total SOL in pot
  platformFee: number; // Percentage (5%)
  isPublic: boolean;
  creatorWallet: string;
  players: Player[];
  winner?: string | string[]; // Wallet address(es)
}

export interface Player {
  wallet: string;
  username: string;
  avatar?: string;
  battleWallet: string; // Generated wallet for this match
  startingBalance: number; // SOL
  currentBalance: number;
  percentGain: number;
  rank: number;
  portfolio: TokenHolding[];
  trades: Trade[];
}

export interface TokenHolding {
  symbol: string;
  name: string;
  amount: number;
  valueInSol: number;
  percentGain: number;
  percentOfPortfolio: number;
  logo?: string;
}

export interface Trade {
  id: string;
  type: 'buy' | 'sell';
  token: string;
  amount: number;
  priceInSol: number;
  timestamp: number;
  txSignature: string;
}

export interface LeaderboardEntry {
  rank: number;
  wallet: string;
  username: string;
  avatar?: string;
  totalBattles: number;
  wins: number;
  winRate: number;
  totalEarnings: number; // SOL
}
```

---

## Implementation Checklist

### Phase 1: Setup & Foundation
- [ ] Initialize Vite + React + TypeScript project
- [ ] Install and configure Tailwind CSS
- [ ] Add custom colors and fonts to tailwind.config
- [ ] Install shadcn/ui (run `npx shadcn-ui@latest init`)
- [ ] Add required shadcn components using MCP tool
- [ ] Set up React Router DOM
- [ ] Create global styles (CRT effect, grid, glows)
- [ ] Configure Google Fonts import

### Phase 2: Layout & Navigation
- [ ] Build Navbar component
- [ ] Build Footer component
- [ ] Build Layout wrapper with CRT overlay
- [ ] Implement mobile navigation (Sheet)
- [ ] Add Solana wallet integration
- [ ] Create WalletButton component

### Phase 3: Home Page
- [ ] Create HeroSection component
- [ ] Build LiveMatchesGrid component
- [ ] Build MatchCard component
- [ ] Add StatsBanner ticker
- [ ] Implement CreateMatchDialog

### Phase 4: Battle Components
- [ ] Build MatchLobby component
- [ ] Create LiveDashboard layout
- [ ] Build PlayerRankCard component
- [ ] Build PortfolioPanel component
- [ ] Create CountdownTimer with color transitions
- [ ] Add real-time data fetching (React Query)

### Phase 5: Leaderboard & Profile
- [ ] Build LeaderboardTable component
- [ ] Add timeframe tabs (all-time, weekly, daily)
- [ ] Create Profile page
- [ ] Add match history view
- [ ] Build achievement/stats display

### Phase 6: Animations & Polish
- [ ] Add Framer Motion page transitions
- [ ] Implement hover effects on cards
- [ ] Add number count-up animations
- [ ] Create confetti effect for wins
- [ ] Add loading skeletons
- [ ] Implement toast notifications

### Phase 7: Accessibility & Testing
- [ ] Add ARIA labels to all interactive elements
- [ ] Test keyboard navigation
- [ ] Verify focus indicators
- [ ] Test with screen reader
- [ ] Check color contrast ratios
- [ ] Test on mobile devices
- [ ] Cross-browser testing

---

## Example Component Implementation

### Example: MatchCard.tsx (Full Implementation)
```tsx
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { Link } from 'react-router-dom';

interface MatchCardProps {
  match: {
    id: string;
    type: '1v1' | '1v1v1' | '1v1v1v1' | '1v1v1v1v1';
    entryAmount: number;
    status: 'live' | 'waiting' | 'completed';
    timeRemaining?: number;
    currentPlayers: number;
    maxPlayers: number;
    leader?: {
      username: string;
      avatar?: string;
      percentGain: number;
    };
  };
}

export function MatchCard({ match }: MatchCardProps) {
  const matchTypeColors = {
    '1v1': 'bg-arcade-red',
    '1v1v1': 'bg-coral',
    '1v1v1v1': 'bg-cyan',
    '1v1v1v1v1': 'bg-mint-green'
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
    }
  };

  const timeElapsedPercent = match.timeRemaining 
    ? (1 - match.timeRemaining / (24 * 60 * 60)) * 100 
    : 0;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="relative overflow-hidden bg-charcoal border-slate hover:border-cyan transition-all duration-300 hover:shadow-glow-cyan">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <Badge className={`${matchTypeColors[match.type]} text-xs font-retro uppercase`}>
              {match.type}
            </Badge>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${statusConfig[match.status].dot} ${statusConfig[match.status].pulse}`} />
              <span className="text-xs font-retro uppercase text-ash">
                {statusConfig[match.status].label}
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Entry Amount */}
          <div className="text-center">
            <div className="text-3xl font-retro text-ghost mb-1">
              💰 {match.entryAmount} SOL
            </div>
            <div className="text-sm text-ash">ENTRY</div>
          </div>

          {/* Countdown Timer */}
          {match.timeRemaining && (
            <div className="text-center">
              <div className={`text-xl font-retro ${
                match.timeRemaining < 300 ? 'text-arcade-red animate-pulse' :
                match.timeRemaining < 3600 ? 'text-coral' :
                'text-ash'
              }`}>
                ⏱️ {formatDistanceToNow(Date.now() + match.timeRemaining * 1000, { addSuffix: false })}
              </div>
              <Progress value={timeElapsedPercent} className="mt-2 h-1" />
            </div>
          )}

          {/* Leader Info */}
          {match.leader && (
            <div className="flex items-center gap-3 p-3 rounded bg-deep-space border border-slate">
              <Avatar className="h-10 w-10">
                <AvatarImage src={match.leader.avatar} alt={match.leader.username} />
                <AvatarFallback>{match.leader.username[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="text-sm font-sans text-ghost">{match.leader.username}</div>
                <div className={`text-lg font-mono font-bold ${
                  match.leader.percentGain >= 0 ? 'text-mint-green' : 'text-arcade-red'
                }`}>
                  {match.leader.percentGain >= 0 ? '+' : ''}{match.leader.percentGain}%
                  {match.leader.percentGain >= 0 && <TrendingUp className="inline ml-1 h-4 w-4" />}
                </div>
              </div>
            </div>
          )}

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
            ) : (
              <Button className="w-full bg-arcade-red hover:bg-arcade-red/90 shadow-glow-red hover:shadow-glow-red-strong text-ghost font-bold">
                JOIN BATTLE
              </Button>
            )}
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
```

---

## Performance Optimization

### Code Splitting
```tsx
import { lazy, Suspense } from 'react';

const Leaderboard = lazy(() => import('./pages/Leaderboard'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Leaderboard />
    </Suspense>
  );
}
```

### Image Optimization
```tsx
// Use next-gen formats and lazy loading
<img 
  src="/assets/hero-bg.webp"
  alt="Background"
  loading="lazy"
  decoding="async"
/>
```

### Memoization
```tsx
import { memo, useMemo } from 'react';

export const MatchCard = memo(function MatchCard({ match }: MatchCardProps) {
  const formattedTime = useMemo(
    () => formatDistanceToNow(match.endTime),
    [match.endTime]
  );
  
  return (
    // Component JSX
  );
});
```

---

## Final Notes

**Key Principles:**
1. **Mobile-first** responsive design
2. **Accessibility** is non-negotiable (WCAG AA minimum)
3. **Performance** matters - lazy load, code split, optimize
4. **Consistency** - reuse shadcn components, follow design system
5. **Retro aesthetic** - but keep it professional and clean

**Don't:**
- Use typical AI colors (purple, generic blue, yellow)
- Make it look amateurish or cheap
- Overwhelm with animations
- Forget keyboard navigation
- Ignore loading states

**Do:**
- Embrace retro gaming vibes with neon colors
- Keep it clean and readable
- Use subtle animations that enhance UX
- Test on real devices
- Follow the design system strictly

When implementing, start with the core components (Layout, Navbar, MatchCard) and build from there. Use the shadcn MCP tool to add components as needed. Focus on getting one page perfect before moving to the next.