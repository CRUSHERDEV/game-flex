
import React from 'react';

interface AffiliateGameCardProps {
  title: string;
  category: string;
  thumbnail: string;
  affiliateUrl: string;
}

const AffiliateGameCard: React.FC<AffiliateGameCardProps> = ({ title, category, thumbnail, affiliateUrl }) => {
  return (
    <div className='game-card'>
      <img src={thumbnail} alt={title} />
      <h3 style={{ margin: '12px 0 6px', fontSize: '20px', fontWeight: 600 }}>{title}</h3>
      <p style={{ color: '#F2B705', marginBottom: '12px' }}>{category}</p>
      <a href={affiliateUrl} target='_blank' rel='noopener noreferrer'>
        <button style={{ padding: '10px 20px', backgroundColor: '#FF4C29', color: '#fff', fontWeight: 600 }}>Get Game</button>
      </a>
    </div>
  );
};

export default AffiliateGameCard;

