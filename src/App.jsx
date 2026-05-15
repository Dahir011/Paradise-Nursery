import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

function LandingPage() {
  return (
    <div className="landing-page" id="landing-page">
      <div className="landing-overlay"></div>
      <div className="landing-content">
        <div className="landing-badge">🌿 Welcome to</div>
        <h1 className="landing-title">Paradise Nursery</h1>
        <p className="landing-subtitle">
          Where Green Meets Serenity — Discover the finest collection of houseplants 
          to transform your space into a lush paradise.
        </p>
        <Link to="/products" className="get-started-btn" id="get-started-btn">
          Get Started
          <span className="btn-arrow">→</span>
        </Link>
      </div>
      <div className="landing-about-section">
        <AboutUs />
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/cart" element={<CartItem />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
