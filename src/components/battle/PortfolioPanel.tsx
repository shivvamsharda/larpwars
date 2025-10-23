import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { TokenHolding, Trade } from '@/types';

interface PortfolioPanelProps {
  totalValue: number;
  startValue: number;
  percentGain: number;
  holdings: TokenHolding[];
  recentTrades: Trade[];
}

export function PortfolioPanel({
  totalValue,
  percentGain,
  holdings,
  recentTrades
}: PortfolioPanelProps) {
  return (
    <div className="space-y-6">
      {/* Portfolio Header */}
      <Card className="bg-charcoal border-slate p-6">
        <div className="text-center mb-4">
          <div className="text-4xl font-mono font-bold text-ghost mb-2">
            {totalValue.toFixed(3)} SOL
          </div>
          <div className="text-lg text-ash mb-4">
            ${(totalValue * 100).toFixed(2)} USD
          </div>
          <div className={`flex items-center justify-center gap-2 text-2xl font-retro ${
            percentGain >= 0 ? 'text-mint-green' : 'text-arcade-red'
          }`}>
            {percentGain >= 0 ? <TrendingUp className="h-6 w-6" /> : <TrendingDown className="h-6 w-6" />}
            {percentGain >= 0 ? '+' : ''}{percentGain}%
          </div>
        </div>
      </Card>

      {/* Holdings */}
      <div>
        <h3 className="font-sans font-bold text-ghost mb-4">Holdings</h3>
        <div className="space-y-3">
          {holdings.length > 0 ? (
            holdings.map((holding, index) => (
              <Card key={index} className="bg-charcoal border-slate p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate flex items-center justify-center font-retro text-xs">
                      {holding.symbol.substring(0, 2)}
                    </div>
                    <div>
                      <div className="font-sans font-medium text-ghost">{holding.symbol}</div>
                      <div className="text-xs text-ash">{holding.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-ghost">{holding.valueInSol.toFixed(3)} SOL</div>
                    <div className={`text-sm font-mono ${
                      holding.percentGain >= 0 ? 'text-mint-green' : 'text-arcade-red'
                    }`}>
                      {holding.percentGain >= 0 ? '+' : ''}{holding.percentGain}%
                    </div>
                  </div>
                </div>
                <Progress value={holding.percentOfPortfolio} className="h-1" />
                <div className="text-xs text-ash mt-1">
                  {holding.percentOfPortfolio.toFixed(1)}% of portfolio
                </div>
              </Card>
            ))
          ) : (
            <Card className="bg-charcoal border-slate p-6 text-center">
              <p className="text-ash">No holdings yet</p>
            </Card>
          )}
        </div>
      </div>

      <Separator className="bg-slate" />

      {/* Recent Trades */}
      <div>
        <h3 className="font-sans font-bold text-ghost mb-4">Recent Trades</h3>
        <div className="space-y-2">
          {recentTrades.length > 0 ? (
            recentTrades.slice(0, 10).map((trade) => (
              <div key={trade.id} className="flex items-center justify-between p-2 rounded hover:bg-charcoal/50">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-retro ${
                    trade.type === 'buy' ? 'text-mint-green' : 'text-arcade-red'
                  }`}>
                    {trade.type.toUpperCase()}
                  </span>
                  <span className="text-sm text-ghost">{trade.token}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono text-ghost">{trade.priceInSol.toFixed(3)} SOL</div>
                  <div className="text-xs text-ash">
                    {new Date(trade.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-ash py-4">No trades yet</div>
          )}
        </div>
      </div>
    </div>
  );
}
