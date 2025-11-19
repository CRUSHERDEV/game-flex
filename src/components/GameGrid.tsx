
import React from 'react';
import AffiliateGameCard from './AffiliateGameCard';

const games = [
  { title: 'Hyper Dash', category: 'Action', thumbnail: '/assets/images/placeholder.png', affiliateUrl: 'https://affiliate.link/hyperdash' },
  { title: 'Clash Lite', category: 'Strategy', thumbnail: '/assets/images/placeholder.png', affiliateUrl: 'https://affiliate.link/clashlite' },
  { title: 'Puzzle Mania', category: 'Puzzle', thumbnail: '/assets/images/placeholder.png', affiliateUrl: 'https://affiliate.link/puzzlemania' },
  { title: 'Football Freekicks', category: 'Sports', thumbnail: '/assets/images/placeholder.png', affiliateUrl: 'https://affiliate.link/footballfreekicks' },
];

const GameGrid = () => {
  return (
    <section id='games' style={{ padding: '60px 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
      {games.map((game, i) => (
        <AffiliateGameCard key={i} {...game} />
      ))}
    </section>
  );
};

export default GameGrid;

