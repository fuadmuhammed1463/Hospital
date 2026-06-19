import React from 'react';
import "./About.css";

function About() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <img src="/Images/logo.jpg" alt="Logo" className="logo-img" />
          <div className="logo-name">
            Burak Eye Center
            <span>Specialized Eye Care</span>
          </div>
        </div>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="about-hero">
        <h1>About Our Center</h1>
        <p>Dedicated to exceptional eye care since 2005</p>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="stat-card">
          <h2>20+</h2>
          <p>Years of Excellence</p>
        </div>
        <div className="stat-card">
          <h2>50K+</h2>
          <p>Patients Treated</p>
        </div>
        <div className="stat-card">
          <h2>15+</h2>
          <p>Specialist Doctors</p>
        </div>
        <div className="stat-card">
          <h2>98%</h2>
          <p>Patient Satisfaction</p>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission">
        <div className="mission-image">
          <img
            src="https://tinkbird.com/wp-content/uploads/2024/05/happier-doctor-with-a-big-smile-on-his-face.jpg"
            alt="Doctor"
          />
        </div>
        <div className="mission-text">
          <span className="about-badge">Our Mission</span>
          <h2>Committed to Excellence in Eye Care</h2>
          <p>
            At Burak Specialized Eye Care Center, we provide exceptional
            ophthalmology services with compassion and integrity. Our
            state-of-the-art facilities and experienced team ensure the
            best outcomes for every patient.
          </p>
          <ul className="mission-list">
            <li>✅ Compassionate & personalized care</li>
            <li>✅ Board-certified ophthalmologists</li>
            <li>✅ Advanced diagnostic technology</li>
            <li>✅ Comprehensive follow-up programs</li>
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <h2>Why Choose Us</h2>
        <div className="values-grid">
          <div className="value-card">
            <span>👁</span>
            <h3>Expert Eye Care</h3>
            <p>Specialists trained at top institutions worldwide.</p>
          </div>
          <div className="value-card">
            <span>🏥</span>
            <h3>Modern Facilities</h3>
            <p>Equipped with the latest ophthalmic technology.</p>
          </div>
          <div className="value-card">
            <span>❤️</span>
            <h3>Patient First</h3>
            <p>Every decision centers around patient wellbeing.</p>
          </div>
          <div className="value-card">
            <span>🚑</span>
            <h3>24/7 Emergency</h3>
            <p>Round-the-clock care for urgent eye conditions.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Burak Specialized Eye Care Center</p>
      </footer>
    </div>
  );
}

export default About;
