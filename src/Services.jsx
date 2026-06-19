import React from 'react';
import "./Services.css";

function Services() {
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
          <li><a href="/doctors">Doctors</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="services-hero">
        <h1>Our Services</h1>
        <p>Comprehensive eye care solutions under one roof</p>
      </section>

      {/* Main Services */}
      <section className="services-section">
        <h2>What We Offer</h2>
        <div className="services-grid">
          <div className="srv-card">
            <span>👁</span>
            <h3>Comprehensive Eye Exam</h3>
            <p>Full evaluation of vision and eye health using advanced diagnostic tools.</p>
          </div>
          <div className="srv-card">
            <span>🔬</span>
            <h3>Cataract Surgery</h3>
            <p>Minimally invasive cataract removal with premium intraocular lens implants.</p>
          </div>
          <div className="srv-card">
            <span>💧</span>
            <h3>Glaucoma Treatment</h3>
            <p>Early detection and long-term management of glaucoma to preserve vision.</p>
          </div>
          <div className="srv-card">
            <span>⚡</span>
            <h3>LASIK Surgery</h3>
            <p>Laser vision correction for nearsightedness, farsightedness, and astigmatism.</p>
          </div>
          <div className="srv-card">
            <span>🩺</span>
            <h3>Retina Care</h3>
            <p>Diagnosis and treatment of retinal diseases including macular degeneration.</p>
          </div>
          <div className="srv-card">
            <span>👶</span>
            <h3>Pediatric Eye Care</h3>
            <p>Specialized vision care and treatment for infants, children, and teens.</p>
          </div>
          <div className="srv-card">
            <span>🕶</span>
            <h3>Contact Lens Fitting</h3>
            <p>Professional fitting and prescription for all types of contact lenses.</p>
          </div>
          <div className="srv-card">
            <span>🚑</span>
            <h3>Emergency Eye Care</h3>
            <p>24/7 urgent care for eye injuries, infections, and sudden vision loss.</p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="services-cta">
        <h2>Ready to Book an Appointment?</h2>
        <p>Our specialists are here to help you see the world clearly.</p>
        <a href="/login" className="cta-btn">Book Appointment</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Burak Specialized Eye Care Center</p>
      </footer>
    </div>
  );
}

export default Services;
