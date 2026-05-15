import React from 'react';

function AboutUs() {
  return (
    <div className="about-us-container">
      <div className="about-us-content">
        <h1 className="about-us-title">About Paradise Nursery</h1>
        <div className="about-us-divider"></div>
        <p className="about-us-description">
          Welcome to <strong>Paradise Nursery</strong>, your one-stop destination for premium houseplants 
          that bring life, color, and fresh air into your living spaces. Founded with a passion for 
          greenery and sustainability, we have been helping plant enthusiasts transform their homes 
          and offices into lush, vibrant sanctuaries.
        </p>
        <p className="about-us-description">
          At Paradise Nursery, we carefully curate a diverse collection of houseplants — from 
          air-purifying wonders and aromatic herbs to stunning succulents and exotic tropical plants. 
          Each plant is nurtured with love and delivered to your doorstep with care, ensuring they 
          arrive healthy and ready to thrive.
        </p>
        <p className="about-us-description">
          Our mission is simple: <em>to make the world a greener, happier place — one plant at a time.</em> 
          Whether you're a seasoned plant parent or just starting your green journey, we're here to 
          guide you every step of the way with expert tips, quality plants, and exceptional service.
        </p>
        <div className="about-us-values">
          <div className="value-card">
            <span className="value-icon">🌱</span>
            <h3>Sustainably Grown</h3>
            <p>All our plants are grown using eco-friendly practices.</p>
          </div>
          <div className="value-card">
            <span className="value-icon">🚚</span>
            <h3>Safe Delivery</h3>
            <p>Carefully packaged and delivered fresh to your door.</p>
          </div>
          <div className="value-card">
            <span className="value-icon">💚</span>
            <h3>Expert Support</h3>
            <p>Our team of plant experts is always ready to help.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
