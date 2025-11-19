
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Contact = () => (
  <div>
    <Header />
    <section style={{ padding: '80px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '20px', textAlign: 'center' }}>Contact Us</h1>
      <p style={{ fontSize: '18px', marginBottom: '30px', textAlign: 'center' }}>
        Have questions or suggestions? Reach out to us and we’ll get back to you as soon as possible.
      </p>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <input type='text' placeholder='Your Name' style={{ padding: '12px', borderRadius: '8px', border: '1px solid #666' }} />
        <input type='email' placeholder='Your Email' style={{ padding: '12px', borderRadius: '8px', border: '1px solid #666' }} />
        <textarea placeholder='Your Message' style={{ padding: '12px', borderRadius: '8px', border: '1px solid #666', minHeight: '150px' }} />
        <button type='submit' style={{ padding: '12px 24px', backgroundColor: '#FF4C29', color: '#fff', fontWeight: 600 }}>Send Message</button>
      </form>
    </section>
    <Footer />
  </div>
);

export default Contact;

