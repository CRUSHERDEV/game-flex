
import React from 'react';

const Hero = () => {
  return (
    <section style={{ padding: '100px 20px', textAlign: 'center', background: 'linear-gradient(135deg, #FF4C29 0%, #F2B705 100%)' }}>
      <h2 style={{ fontSize: '48px', fontWeight: 700, marginBottom: '20px' }}>Discover Top Games & Deals</h2>
      <p style={{ fontSize: '18px', marginBottom: '30px' }}>Find your favorite games and get them through our trusted affiliates.</p>
      <a href='#games'><button style={{ padding: '12px 24px', fontWeight: 600, backgroundColor: '#1A1A1D', color: '#FF4C29' }}>Browse Games</button></a>
    </section>
  );
};

export default Hero;

