import { MatchCard } from '@/components/battle/MatchCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Match } from '@/types';

interface LiveMatchesGridProps {
  matches: Match[];
  onLoadMore?: () => void;
}

export function LiveMatchesGrid({ matches, onLoadMore }: LiveMatchesGridProps) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-retro text-ghost text-center mb-12">
          LIVE BATTLES
        </h2>

        {matches.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 items-stretch">
              {matches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>

            {onLoadMore && (
              <div className="text-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={onLoadMore}
                  className="border-cyan text-cyan hover:bg-cyan/10"
                >
                  Load More
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-ash mb-6">No live battles. Create one!</p>
            <Link to="/create-battle">
              <Button className="bg-arcade-red hover:bg-arcade-red/90 text-ghost font-bold">
                Create Battle
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
