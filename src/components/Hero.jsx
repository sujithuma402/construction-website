import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-title">
            Build Your Future with <span className="highlight">Confidence</span>
          </h1>
          <p className="hero-desc">
            Premium construction materials with guaranteed quality checks,
            price protection, and 24/7 project tracking.
          </p>
        </div>
        
        <div className="hero-form">
          <h3>Talk to Our Expert</h3>
          <input type="text" placeholder="Name" />
          <input type="text" placeholder="+91 Phone Number" />
          <select defaultValue="">
            <option value="" disabled>Project Type</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="renovation">Renovation</option>
          </select>
          <input type="text" placeholder="Location" />
          <button className="book-btn">Book Free Consultation</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;