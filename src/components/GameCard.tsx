
import React from 'react';

interface GameCardProps {
  title: string;
  category: string;
  image: string;
}

const GameCard = ({ title, category, image }: GameCardProps) => {
  return (
    <div style={{ backgroundColor: '#333333', borderRadius: '12px', overflow: 'hidden', textAlign: 'center', cursor: 'pointer' }}>
      <img src={image} alt={title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
      <h3 style={{ margin: '10px 0', fontWeight: 600 }}>{title}</h3>
      <p style={{ color: '#F2B705', marginBottom: '10px' }}>{category}</p>
      <button style={{ marginBottom: '10px', padding: '8px 16px', backgroundColor: '#FF4C29', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Play</button>
    </div>
  );
}

export default GameCard;

