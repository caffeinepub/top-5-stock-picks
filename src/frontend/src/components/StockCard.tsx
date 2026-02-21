import { useState } from 'react';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

interface StockCardProps {
  ticker: string;
  company: string;
  description: string;
  imagePath: string;
  category: string;
  index: number;
}

export function StockCard({
  ticker,
  company,
  description,
  imagePath,
  category,
  index
}: StockCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-market-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-market-gold/10 animate-fade-in-up"
      style={{
        animationDelay: `${index * 100}ms`
      }}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={imagePath}
          alt={`${ticker} - ${company}`}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent opacity-90" />
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm border border-border/50">
          <span className="text-xs font-bold text-foreground uppercase tracking-wide">
            {category}
          </span>
        </div>

        {/* Rank Badge */}
        <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-gradient-to-br from-market-bull to-market-gold flex items-center justify-center shadow-lg">
          <span className="text-lg font-display font-bold text-white">
            {index + 1}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Ticker and Icon */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="text-3xl font-display font-bold text-foreground group-hover:text-market-gold transition-colors">
              {ticker}
            </h3>
            <p className="text-sm font-semibold text-muted-foreground">
              {company}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-market-bull/10 flex items-center justify-center group-hover:bg-market-bull/20 transition-colors">
            <TrendingUp className="w-5 h-5 text-market-bull" />
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Action Button */}
        <button className="w-full mt-4 px-4 py-3 rounded-xl bg-gradient-to-r from-market-bull to-market-gold text-white font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-market-gold/30 transition-all duration-300 group-hover:scale-[1.02]">
          View Analysis
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
    </div>
  );
}
