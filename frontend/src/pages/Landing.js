import React from 'react';

function Landing({ onGetStarted }) {
  return (
    <div className="landing-page">
      {/* Background Elements */}
      <div className="bg-overlay"></div>
      <div className="bg-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      {/* Decorative Corners */}
      <div className="corner-decoration corner-tl"></div>
      <div className="corner-decoration corner-tr"></div>
      <div className="corner-decoration corner-bl"></div>
      <div className="corner-decoration corner-br"></div>

      {/* Horizontal Lines */}
      <div className="horizontal-line line-top"></div>
      <div className="horizontal-line line-bottom"></div>

      <div className="landing-content">
        {/* Logo Symbol */}
        <div className="luxury-emblem">
          <div className="emblem-ring"></div>
          <span className="emblem-icon">✦</span>
        </div>

        {/* Restaurant Name */}
        <div className="landing-header">
          <div className="header-line"></div>
          <h1>The Grand Elegance</h1>
          <div className="header-line"></div>
        </div>

        {/* Tagline */}
        <div className="landing-tagline">
          <span className="tagline-separator">◆</span>
          FINE DINING & COCKTAILS
          <span className="tagline-separator">◆</span>
        </div>

        {/* Decorative Star */}
        <div className="star-divider">
          <span>✦</span>
        </div>

        {/* Description */}
        <div className="landing-description">
          <p>
            Experience the epitome of culinary excellence where every dish tells a story
            and every moment becomes a cherished memory. Our master chefs craft exquisite
            flavors using the finest ingredients, perfectly paired with our world-class
            selection of wines and cocktails.
          </p>
          <p>
            Step into an atmosphere of refined luxury, where elegant surroundings meet
            impeccable service. Whether celebrating life's special moments or enjoying
            an intimate evening, The Grand Elegance promises an unforgettable experience.
          </p>
        </div>

        {/* Features */}
        <div className="landing-features">
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🍽️</span>
            </div>
            <h3>Exquisite Cuisine</h3>
            <p>Internationally acclaimed chefs</p>
          </div>
          <div className="feature-divider"></div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🍷</span>
            </div>
            <h3>Fine Wines</h3>
            <p>Curated vintage collection</p>
          </div>
          <div className="feature-divider"></div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">✨</span>
            </div>
            <h3>Elegant Ambiance</h3>
            <p>Refined luxury setting</p>
          </div>
        </div>

        {/* Star Divider */}
        <div className="star-divider">
          <span>✦</span>
        </div>

        {/* CTA Button */}
        <div className="landing-cta">
          <button className="btn-luxury" onClick={onGetStarted}>
            <span className="btn-text">Reserve Your Table</span>
            <span className="btn-arrow">→</span>
          </button>
          <p className="cta-note">We await to serve you</p>
        </div>

        {/* Footer Info */}
        <div className="landing-footer">
          <div className="footer-divider"></div>
          <div className="footer-info">
            <p className="footer-hours">Open Daily: 11:00 AM - 11:00 PM</p>
            <p className="footer-tagline">✦ The Ultimate Dining Experience ✦</p>
            <p className="footer-address">123 Luxury Lane, Prestige District</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;