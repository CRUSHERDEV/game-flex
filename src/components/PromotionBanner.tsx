
import React from 'react';

const PromotionBanner = () => {
  return (
    <section id='promotions' style={{ margin: '40px 20px', padding: '60px 20px', borderRadius: '12px', backgroundColor: '#FF4C29', textAlign: 'center', color: '#fff' }}>
      <h2 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '20px' }}>Special Offers</h2>
      <p style={{ fontSize: '18px', marginBottom: '30px' }}>Check out these exclusive deals from our affiliate partners!</p>
      <a href='https://affiliate.link/promo' target='_blank' rel='noopener noreferrer'>
        <button style={{ padding: '12px 24px', fontWeight: 600, backgroundColor: '#1A1A1D', color: '#FF4C29' }}>View Deals</button>
      </a>
    </section>
  );
};

export default PromotionBanner;

