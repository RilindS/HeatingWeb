import React from 'react';
import '../assets/styles/About.css';

function About() {
  return (
    <section id="about" className="about">
      <h2>Welcome to Air Care</h2>
      <p>For 25 years, Air Care, Heating & Air Conditioning Experts has served as your family-owned and operated residential and light commercial HVAC company.</p>
      <div className="about-content">
        <div className="service">
          <h3>AC Services</h3>
          <p>Great supplier of trust</p>
        </div>
        <div className="service">
          <h3>Heating Services</h3>
          <p>Repair, Replace, Maintenance</p>
        </div>
        <div className="service">
          <h3>Energy Services</h3>
          <p>Efficient and reliable solutions</p>
        </div>
      </div>
    </section>
  );
}

export default About;
