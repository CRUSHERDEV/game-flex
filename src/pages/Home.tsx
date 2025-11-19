
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CategoryTabs from '../components/CategoryTabs';
import GameGrid from '../components/GameGrid';
import Carousel from '../components/Carousel';
import PromotionBanner from '../components/PromotionBanner';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <CategoryTabs />
      <GameGrid />
      <Carousel />
      <PromotionBanner />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;

