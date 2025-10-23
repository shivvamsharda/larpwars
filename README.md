# LARPWars

A retro-arcade themed competitive Solana memecoin trading platform. Prove your trading skills in head-to-head battles. Winner takes all.

## Features

- **Retro Arcade Aesthetic**: 1980s/90s fighting game meets modern trading terminal
- **Competitive Trading**: 1v1 through 1v1v1v1v1 battle formats
- **Real-time Updates**: Live portfolio tracking and rankings
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Accessibility**: WCAG AA compliant with keyboard navigation

## Tech Stack

- **React 18+** with TypeScript
- **Vite** - Lightning fast build tool
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality component library
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations
- **Zustand** - Lightweight state management
- **React Query** - Server state management
- **Solana Web3.js** - Blockchain integration

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## Development

The app will be available at http://localhost:5173 (or another port if 5173 is in use).

### Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn components
│   ├── layout/               # Navbar, Footer, Layout
│   ├── battle/               # Battle-specific components
│   ├── leaderboard/          # Leaderboard components
│   └── home/                 # Home page components
├── pages/                    # Route pages
├── lib/                      # Utilities and helpers
├── hooks/                    # Custom React hooks
├── stores/                   # Zustand state stores
└── types/                    # TypeScript type definitions
```

### Custom Theme

The app uses a custom color palette inspired by retro arcade games:

- **Arcade Red** (#FF3366) - Primary action color
- **Mint Green** (#00FF88) - Success/positive states
- **Coral** (#FF6B35) - Warning states
- **Cyan** (#00D9FF) - Accent/interactive elements
- **Deep Space** (#0A0E27) - Background
- **Charcoal** (#1A1F3A) - Cards/surfaces

### Fonts

- **Press Start 2P** - Retro pixel font for headings
- **Space Grotesk** - Modern sans-serif for body text
- **JetBrains Mono** - Monospace for data/numbers

## Key Features

### Battle System
- Multiple battle formats (1v1, 1v1v1, 1v1v1v1, 1v1v1v1v1)
- Real-time portfolio tracking
- Live rankings and countdown timers
- Winner-take-all prize pools

### Design Elements
- CRT scanline overlay effect
- Animated retro grid background
- Glowing effects on interactive elements
- Responsive card hover animations
- Infinite scrolling stats ticker

### Accessibility
- Keyboard navigation support
- ARIA labels on all interactive elements
- Focus indicators
- Screen reader compatible

## Deployment

Build the project for production:

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## License

MIT

## Credits

Built with Claude Code following the comprehensive LARPWars UI/UX specification.
