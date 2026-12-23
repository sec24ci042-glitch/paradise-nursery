import { useState } from 'react';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');

  function navigate(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  return (
    <>
      {page === 'home' && (
        <main className="landing-page">
          <section className="hero-wrapper">
            <div className="hero-content">
              <div className="hero-brand"><span className="brand-mark">✦</span> Paradise Nursery</div>
              <h1>Paradise Nursery</h1>
              <h2 className="hero-subtitle">Bring a little nature home.</h2>
              <p>Find beautiful houseplants for every corner of your life.</p>
              <button className="primary-button hero-button" onClick={() => navigate('plants')}>
                Get Started <span aria-hidden="true">→</span>
              </button>
            </div>
            <AboutUs />
          </section>
        </main>
      )}
      {page === 'plants' && <ProductList navigate={navigate} />}
      {page === 'cart' && <CartItem navigate={navigate} />}
    </>
  );
}
