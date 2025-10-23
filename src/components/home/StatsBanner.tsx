export function StatsBanner() {
  const stats = [
    '💰 $2.3M TOTAL VOLUME',
    '⚔️ 1,247 BATTLES TODAY',
    '🏆 TOP TRADER: DegenerateApe +847%',
    '🔥 BIGGEST POT: 50 SOL',
    '👥 5,432 ACTIVE TRADERS',
  ];

  // Duplicate stats for seamless loop
  const duplicatedStats = [...stats, ...stats];

  return (
    <div className="bg-charcoal border-y border-slate overflow-hidden py-4">
      <div className="ticker-animate flex gap-12">
        {duplicatedStats.map((stat, index) => (
          <span
            key={index}
            className="font-retro text-sm text-mint-green whitespace-nowrap"
          >
            {stat}
          </span>
        ))}
      </div>
    </div>
  );
}
