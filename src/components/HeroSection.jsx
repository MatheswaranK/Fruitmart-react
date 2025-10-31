import React from 'react';

function HeroSection() {
  return (
    <section className="text-white text-center py-5 hero-section" style={{background: '#4a90e2'}}>
      <div className="container py-5 hero-content">
        <h1 className="display-4 fw-bold">Fresh Fruits Delivered Daily</h1>
        <p className="lead mb-4">Healthy, delicious, and hand-picked just for you!</p>
        <a href="#fruitsSection" className="btn btn-warning btn-lg fw-bold">
          <i className="bi bi-cart-fill"></i> Shop Now</a>
      </div>
    </section>
  );
}

export default HeroSection;
