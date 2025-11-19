
import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '40px 20px', backgroundColor: '#1A1A1D', color: '#F5F5F5', textAlign: 'center' }}>
      <div style={{ marginBottom: '20px' }}>
        <a href='#' style={{ margin: '0 10px' }}>About</a>
        <a href='#contact' style={{ margin: '0 10px' }}>Contact</a>
        <a href='#promotions' style={{ margin: '0 10px' }}>Promotions</a>
        <a href='#' style={{ margin: '0 10px' }}>Privacy</a>
      </div>
      <div>&copy; 2025 Game Flex. All rights reserved.</div>
    </footer>
  );
};

export default Footer;

