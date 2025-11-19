
import React from 'react';
import AffiliateGameCard from './AffiliateGameCard';

const trendingGames = [
  { title: 'Valorant', category: 'Action', thumbnail: '/assets/images/valorant.png', affiliateUrl: 'https://affiliate.link/valorant' },
  { title: 'Apex Legends', category: 'Action', thumbnail: '/assets/images/apexlegends.png', affiliateUrl: 'https://affiliate.link/apexlegends' },
  { title: 'CarX Drift Racing', category: 'Racing', thumbnail: '/assets/images/carxdrift.png', affiliateUrl: 'https://affiliate.link/carxdrift' },
  { title: 'Idle Tycoon', category: 'Simulation', thumbnail: '/assets/images/idletycoon.png', affiliateUrl: 'https://affiliate.link/idletycoon' },
  { title: 'Candy Crush Saga', category: 'Puzzle', thumbnail: '/assets/images/candycrush.png', affiliateUrl: 'https://affiliate.link/candycrush' },
  { title: 'FIFA 24', category: 'Sports', thumbnail: '/assets/images/fifa24.png', affiliateUrl: 'https://affiliate.link/fifa24' },
  { title: 'Cooking Craze', category: 'Casual', thumbnail: '/assets/images/cookingcraze.png', affiliateUrl: 'https://affiliate.link/cookingcraze' },
  { title: 'Word Connect', category: 'Word / Trivia', thumbnail: '/assets/images/wordconnect.png', affiliateUrl: 'https://affiliate.link/wordconnect' },
  { title: 'Call of Duty: Modern Warfare', category: 'Shooter', thumbnail: '/assets/images/codmw.png', affiliateUrl: 'https://affiliate.link/codmw' },
  { title: 'Clash of Clans', category: 'Strategy', thumbnail: '/assets/images/clashofclans.png', affiliateUrl: 'https://affiliate.link/clashofclans' }
];

const Carousel = () => (
  <section style={{ padding: '60px 20px' }}>
    <h2 style={{ fontSize: '36px', fontWeight: 600, marginBottom: '20px', textAlign: 'center' }}>Trending Games</h2>
    <div style={{ display: 'flex', overflowX: 'auto', gap: '16px', padding: '0 10px' }}>
      {trendingGames.map((game, i) => (
        <div key={i} style={{ minWidth: '220px' }}>
          <AffiliateGameCard {...game} />
        </div>
      ))}
    </div>
  </section>
);

export default Carousel;

