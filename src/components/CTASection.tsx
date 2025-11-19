
import React from 'react';

const CTASection = () => {
  return (
    <section style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#1A1A1D', color: '#F5F5F5', borderRadius: '12px', margin: '40px 20px' }}>
      <h2 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '20px' }}>Join Our Community</h2>
      <p style={{ fontSize: '18px', marginBottom: '30px' }}>Subscribe to get the latest game deals and affiliate updates directly in your inbox.</p>
      <input type='email' placeholder='Enter your email' style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #666', marginRight: '12px', width: '250px' }} />
      <button style={{ padding: '12px 24px', fontWeight: 600, backgroundColor: '#FF4C29', color: '#fff' }}>Subscribe</button>
    </section>
  );
};

export default CTASection;

