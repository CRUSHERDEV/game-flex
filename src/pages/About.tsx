
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => (
  <div>
    <Header />
    <section style={{ padding: '80px 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>About Game Flex</h1>
      <p style={{ fontSize: '18px', maxWidth: '800px', margin: '0 auto' }}>
        Game Flex is your trusted platform for discovering the best games online. All games link directly through our affiliate partners, so you can play safely and we earn a small commission.
      </p>
    </section>
    <Footer />
  </div>
);

export default About;

