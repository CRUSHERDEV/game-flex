
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Terms = () => (
  <div>
    <Header />
    <section style={{ padding: '80px 20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '20px', textAlign: 'center' }}>Privacy & Terms</h1>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '16px' }}>
        Game Flex is an affiliate website. All games link directly to our trusted partners. We do not host any games ourselves.
      </p>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '16px' }}>
        By using this site, you agree to our Terms of Service and Privacy Policy. All purchases made through our affiliate links support our platform at no additional cost to you.
      </p>
      <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '16px' }}>
        We respect your privacy and do not share personal information with third parties except as required for affiliate tracking.
      </p>
    </section>
    <Footer />
  </div>
);

export default Terms;

