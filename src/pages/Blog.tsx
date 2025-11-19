
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const posts = [
  { title: 'Top 10 Action Games of 2025', date: 'Nov 1, 2025', link: 'https://affiliate.link/blog1' },
  { title: 'How to Get the Best Deals on Games', date: 'Oct 20, 2025', link: 'https://affiliate.link/blog2' },
  { title: 'Puzzle Games That Boost Brain Power', date: 'Oct 5, 2025', link: 'https://affiliate.link/blog3' },
];

const Blog = () => (
  <div>
    <Header />
    <section style={{ padding: '80px 20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '40px', textAlign: 'center' }}>Blog & News</h1>
      <div style={{ display: 'grid', gap: '24px' }}>
        {posts.map((post, i) => (
          <a key={i} href={post.link} target='_blank' rel='noopener noreferrer' style={{ padding: '20px', backgroundColor: '#333', borderRadius: '12px', display: 'block', textDecoration: 'none', color: '#F5F5F5' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>{post.title}</h2>
            <p style={{ color: '#F2B705' }}>{post.date}</p>
          </a>
        ))}
      </div>
    </section>
    <Footer />
  </div>
);

export default Blog;

