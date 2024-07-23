import React from 'react';
import heroImage from '../assets/images/hero-image.jpg';
import '../assets/styles/Hero.css';

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-content">
        <h1>Save 50% with air care specials & rebate</h1>
        <p>Our technicians are ready to help with your HVAC needs</p>
        <button className="special-offers-btn">Special Offers</button>
        <button className="testimonials-btn">Testimonials</button>
      </div>
      
    </section>
  );
}

export default Hero;
