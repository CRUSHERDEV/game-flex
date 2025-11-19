
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1A1A1D', position: 'sticky', top: 0, zIndex: 100 }}>
      <h1 style={{ color: '#FF4C29', fontSize: '24px', fontWeight: 700 }}>Game Flex</h1>

      <button onClick={() => setOpen(!open)} style={{ display: 'none', color: '#fff', fontSize: '24px', background: 'none' }} className='hamburger'>&#9776;</button>

      <nav style={{ display: 'flex', gap: '15px' }}>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/blog'>Blog</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/terms'>Terms</Link>
      </nav>

      {open && (
        <div style={{ position: 'absolute', top: '60px', right: '20px', backgroundColor: '#1A1A1D', padding: '20px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link to='/' onClick={() => setOpen(false)}>Home</Link>
          <Link to='/about' onClick={() => setOpen(false)}>About</Link>
          <Link to='/blog' onClick={() => setOpen(false)}>Blog</Link>
          <Link to='/contact' onClick={() => setOpen(false)}>Contact</Link>
          <Link to='/terms' onClick={() => setOpen(false)}>Terms</Link>
        </div>
      )}
    </header>
  );
};

export default Header;

