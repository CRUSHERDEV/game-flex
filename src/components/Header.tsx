import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className='bg-white shadow-md p-4 fixed w-full z-50'>
      <div className='container mx-auto flex justify-between items-center'>
        <Link to='/' className='text-2xl font-bold'>GameFlex</Link>
        <nav className='space-x-4'>
          <Link to='/' className='hover:text-blue-600 transition'>Home</Link>
          <Link to='/about' className='hover:text-blue-600 transition'>About</Link>
          <Link to='/contact' className='hover:text-blue-600 transition'>Contact</Link>
          <Link to='/blog' className='hover:text-blue-600 transition'>Blog</Link>
          <Link to='/terms' className='hover:text-blue-600 transition'>Terms</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
