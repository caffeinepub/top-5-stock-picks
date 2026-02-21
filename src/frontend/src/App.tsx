import { StockCard } from './components/StockCard';
import { TrendingUp } from 'lucide-react';

interface Stock {
  ticker: string;
  company: string;
  description: string;
  imagePath: string;
  category: string;
}

const stocks: Stock[] = [
  {
    ticker: 'CAT',
    company: 'Caterpillar Inc.',
    description: 'Leading manufacturer of construction and mining equipment',
    imagePath: '/assets/generated/cat-construction.dim_800x600.png',
    category: 'Industrial'
  },
  {
    ticker: 'GLD',
    company: 'SPDR Gold Trust',
    description: 'Premier gold investment vehicle tracking physical gold prices',
    imagePath: '/assets/generated/gld-gold.dim_800x600.png',
    category: 'Commodities'
  },
  {
    ticker: 'XOM',
    company: 'Exxon Mobil Corp.',
    description: 'Global energy leader in oil and gas exploration',
    imagePath: '/assets/generated/xom-oil.dim_800x600.png',
    category: 'Energy'
  },
  {
    ticker: 'MU',
    company: 'Micron Technology',
    description: 'Innovative semiconductor solutions and memory technology',
    imagePath: '/assets/generated/mu-memory.dim_800x600.png',
    category: 'Technology'
  },
  {
    ticker: 'QQQ',
    company: 'Invesco QQQ Trust',
    description: 'Tech-focused ETF tracking the Nasdaq-100 Index',
    imagePath: '/assets/generated/qqq-tech.dim_800x600.png',
    category: 'Technology'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-market-bull to-market-gold flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-foreground">
                  Top Stock Picks
                </h1>
                <p className="text-sm text-muted-foreground font-medium">
                  Week of February 23, 2026
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-market-bull/10 border border-market-bull/20">
              <div className="w-2 h-2 rounded-full bg-market-bull animate-pulse" />
              <span className="text-sm font-semibold text-market-bull">
                5 Premium Picks
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-market-gold/10 border border-market-gold/30 mb-4">
            <span className="text-sm font-bold text-market-gold uppercase tracking-wider">
              Curated Selection
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight">
            This Week's
            <span className="block mt-2 bg-gradient-to-r from-market-bull via-market-gold to-market-bull bg-clip-text text-transparent animate-gradient">
              Market Leaders
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hand-picked opportunities across diverse sectors for strategic portfolio growth
          </p>
        </div>

        {/* Stock Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {stocks.map((stock, index) => (
            <StockCard
              key={stock.ticker}
              ticker={stock.ticker}
              company={stock.company}
              description={stock.description}
              imagePath={stock.imagePath}
              category={stock.category}
              index={index}
            />
          ))}
        </div>

        {/* Disclaimer */}
        <div className="max-w-4xl mx-auto p-6 rounded-2xl bg-muted/30 border border-border/50">
          <p className="text-sm text-muted-foreground text-center leading-relaxed">
            <strong className="text-foreground">Disclaimer:</strong> This information is for educational purposes only and does not constitute financial advice. 
            Always conduct your own research and consult with a qualified financial advisor before making investment decisions.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Top Stock Picks. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              Built with <span className="text-destructive">♥</span> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'stock-picks-app')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground hover:text-market-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
