# Crypto Explorer

A modern, feature-rich cryptocurrency explorer built with Next.js 15, featuring real-time data from CoinGecko API, dark mode support, and advanced filtering capabilities.

![Crypto Explorer](public/bitcoin-concept.png)

## ✨ Features

### Core Features
- **Real-time Crypto Data** - Live cryptocurrency prices, market caps, and 24h changes from CoinGecko API
- **Favorites System** - Save your favorite cryptocurrencies with persistent storage
- **Asset Details** - Comprehensive information for each cryptocurrency including:
  - Current price and 24h change
  - Market cap and trading volume
  - Circulating and total supply
  - Historical price charts with multiple timeframes
  - Detailed descriptions
- **Search & Filter** - Search by name/symbol and sort by market cap, price, or 24h change
- **Infinite Scroll** - Seamless pagination with automatic loading

### UI/UX Features
- **Dark Mode** - Full dark mode support with system preference detection
- **Responsive Design** - Mobile-first design that works on all devices
- **Skeleton Loading** - Elegant loading states for better UX
- **Error Handling** - Graceful error states with retry functionality
- **Rate Limit Protection** - Smart caching to avoid API rate limits

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first styling
- **Lucide React** - Icon library

### State Management & Data
- **Zustand** - Lightweight state management for favorites
- **SWR Pattern** - Data fetching with caching
- **LocalStorage** - Persistent client-side storage

### Visualization
- **Recharts** - Interactive price charts

### Theming
- **next-themes** - Dark mode implementation

## 📁 Project Structure

```
crypto-explorer/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   └── crypto/
│   │       ├── route.ts          # List cryptocurrencies
│   │       └── [id]/
│   │           ├── route.ts      # Get crypto details
│   │           └── chart/
│   │               └── route.ts  # Get historical chart data
│   ├── assets/
│   │   └── [id]/
│   │       └── page.tsx          # Asset details page
│   ├── favorites/
│   │   └── page.tsx              # Favorites page
│   ├── layout.tsx                # Root layout with navbar & theme
│   ├── page.tsx                  # Home page
│   ├── loading.tsx               # Loading state
│   └── globals.css               # Global styles & design tokens
│
├── modules/                      # Feature modules
│   ├── home/                     # Home page module
│   │   ├── components/
│   │   │   ├── crypto-card/
│   │   │   │   ├── crypto-card.component.tsx
│   │   │   │   └── index.ts
│   │   │   ├── crypto-card-skeleton/
│   │   │   ├── crypto-grid/
│   │   │   ├── crypto-list-header/
│   │   │   ├── favorite-button/
│   │   │   ├── loading-more-indicator/
│   │   │   ├── no-results-state/
│   │   │   ├── search-filter/
│   │   │   └── index.ts
│   │   ├── hooks/
│   │   │   ├── use-crypto-list.hook.ts
│   │   │   └── index.ts
│   │   └── home-page.container.tsx
│   │
│   ├── favorites/                # Favorites page module
│   │   ├── components/
│   │   │   ├── favorites-header/
│   │   │   └── index.ts
│   │   └── favorites-page.container.tsx
│   │
│   ├── asset-details/            # Asset details module
│   │   ├── components/
│   │   │   ├── asset-description/
│   │   │   ├── asset-header/
│   │   │   ├── asset-price-card/
│   │   │   ├── asset-stats-grid/
│   │   │   ├── detail-skeleton/
│   │   │   ├── price-chart/
│   │   │   ├── stat-card/
│   │   │   └── index.ts
│   │   └── asset-details-page.container.tsx
│   │
│   └── shared/                   # Shared resources
│       ├── components/
│       │   ├── empty-state/
│       │   ├── error-state/
│       │   ├── navbar/
│       │   ├── theme-provider/
│       │   ├── theme-toggle/
│       │   ├── ui/
│       │   │   └── button/
│       │   └── index.ts
│       ├── stores/
│       │   ├── favorites.store.ts
│       │   └── index.ts
│       ├── types/
│       │   ├── crypto.types.ts
│       │   └── index.ts
│       └── utils/
│           ├── cache.util.ts
│           ├── cn.util.ts
│           └── index.ts
│
├── lib/                          # Legacy utilities
│   ├── theme-provider.tsx
│   └── utils.ts
│
├── public/                       # Static assets
│   └── images/
│
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── components.json               # shadcn/ui config
└── README.md                     # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd crypto-explorer
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 🔧 Configuration

### Environment Variables

No environment variables are required for basic functionality. The app uses the public CoinGecko API.

For production deployments, you may want to add:

```env
# Optional: CoinGecko API Key (for higher rate limits)
COINGECKO_API_KEY=your_api_key_here
```

### Design Tokens

The app uses Tailwind CSS v4 with custom design tokens defined in `app/globals.css`:

```css
@theme inline {
  /* Colors */
  --color-background: ...;
  --color-foreground: ...;
  --color-primary: ...;
  
  /* Fonts */
  --font-sans: 'Geist', sans-serif;
  
  /* Radius */
  --radius: 0.5rem;
}
```

## 📡 API Integration

### CoinGecko API Endpoints Used

1. **List Cryptocurrencies**
   - Endpoint: `/api/v3/coins/markets`
   - Used for: Home page and favorites list
   - Cache: 15 minutes

2. **Cryptocurrency Details**
   - Endpoint: `/api/v3/coins/{id}`
   - Used for: Asset details page
   - Cache: 10 minutes

3. **Historical Chart Data**
   - Endpoint: `/api/v3/coins/{id}/market_chart`
   - Used for: Price charts
   - Cache: 10 minutes

### Rate Limiting

The app implements smart caching to avoid hitting CoinGecko's rate limits:
- **Memory Cache**: In-memory caching for API responses
- **LocalStorage Cache**: Persistent cache across sessions (30 minutes TTL)
- **Stale-While-Revalidate**: Shows cached data when rate limited

## 🏗️ Architecture

### Module-Based Structure

The project follows a modular architecture where each feature is self-contained:

- **modules/home/** - Home page with crypto list
- **modules/favorites/** - Favorites management
- **modules/asset-details/** - Individual crypto details
- **modules/shared/** - Shared components, stores, and utilities

### Component Organization

Each component follows this structure:
```
component-name/
├── component-name.component.tsx  # Component implementation
└── index.ts                      # Clean export
```

### State Management

- **Zustand Store** - Global state for favorites
- **LocalStorage** - Persistence layer
- **React Hooks** - Local component state

### Data Flow

```
User Action → Component → Hook → API Route → CoinGecko API
                ↓
            Cache Layer (Memory + LocalStorage)
                ↓
            Component Update
```

## 🎨 Design System

### Color Palette

**Dark Mode (Default)**
- Background: Deep blue-black (#0a0e27)
- Primary: Electric blue (#3b82f6)
- Accent: Purple (#8b5cf6)
- Success: Green (#10b981)
- Danger: Red (#ef4444)

**Light Mode**
- Background: White (#ffffff)
- Primary: Blue (#3b82f6)
- Text: Dark gray (#1f2937)

### Typography

- **Headings**: Geist Sans (600-700 weight)
- **Body**: Geist Sans (400 weight)
- **Code**: Geist Mono

### Spacing Scale

Following Tailwind's default spacing scale (0.25rem increments)

## 🧪 Key Features Implementation

### Favorites System

```typescript
// Zustand store with localStorage persistence
const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (id) => { /* ... */ },
      removeFavorite: (id) => { /* ... */ },
      isFavorite: (id) => { /* ... */ },
    }),
    { name: 'crypto-favorites' }
  )
)
```

### Caching System

```typescript
// Multi-layer cache with TTL
const cache = {
  memory: new Map(),
  localStorage: window.localStorage,
  get: (key) => { /* Check memory → localStorage */ },
  set: (key, value, ttl) => { /* Store in both */ },
}
```

### Infinite Scroll

```typescript
// Intersection Observer for automatic loading
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        loadMore()
      }
    }
  )
  // ...
}, [])
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes using conventional commits
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

### Commit Convention

- `feat:` - New features
- `fix:` - Bug fixes
- `chore:` - Configuration/dependency updates
- `docs:` - Documentation changes
- `refactor:` - Code refactoring

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [CoinGecko](https://www.coingecko.com/) - Cryptocurrency data API
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Recharts](https://recharts.org/) - Chart library
- [Lucide](https://lucide.dev/) - Icon library

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

---

Built with ❤️ using Next.js and TypeScript
