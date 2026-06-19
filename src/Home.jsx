import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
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
        <a href="/login" className="nav-btn">
          {user ? user.name : "Book Appointment"}
        </a>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">🏥 Trusted Eye Care in Ethiopia</p>
          <h1>See the World<br /><span>With Clarity</span></h1>
          <p className="hero-sub">Advanced ophthalmology care delivered with compassion.<br />Your vision is our mission.</p>
          <div className="hero-btns">
            <a href="/login" className="btn-primary">Book Appointment</a>
            <a href="/services" className="btn-outline">Our Services</a>
          </div>
        </div>
        <div className="hero-badge">
          <div className="badge-item"><strong>20+</strong><span>Years</span></div>
          <div className="badge-divider" />
          <div className="badge-item"><strong>50K+</strong><span>Patients</span></div>
          <div className="badge-divider" />
          <div className="badge-item"><strong>15+</strong><span>Doctors</span></div>
          <div className="badge-divider" />
          <div className="badge-item"><strong>98%</strong><span>Satisfied</span></div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="section-label">Why Choose Us</div>
        <h2 className="section-title">Care You Can Trust</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👁</div>
            <h3>Expert Eye Care</h3>
            <p>Board-certified ophthalmologists with decades of combined experience.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔬</div>
            <h3>Advanced Technology</h3>
            <p>State-of-the-art diagnostic and surgical equipment for precise results.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Patient-Centered</h3>
            <p>Personalized care plans designed around each patient's unique needs.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚑</div>
            <h3>24/7 Emergency</h3>
            <p>Round-the-clock emergency eye care when you need it most.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-home">
        <div className="services-home-inner">
          <div className="section-label light">What We Offer</div>
          <h2 className="section-title light">Our Core Services</h2>
          <div className="services-home-grid">
            {[
              { icon: "👁", name: "Eye Exam", desc: "Comprehensive vision & health checks" },
              { icon: "🔬", name: "Cataract Surgery", desc: "Minimally invasive lens replacement" },
              { icon: "💧", name: "Glaucoma Care", desc: "Early detection & long-term management" },
              { icon: "⚡", name: "LASIK Surgery", desc: "Laser-based vision correction" },
              { icon: "🩺", name: "Retina Care", desc: "Diagnosis of retinal conditions" },
              { icon: "👶", name: "Pediatric Care", desc: "Gentle care for young patients" },
            ].map((s) => (
              <div className="srv-home-card" key={s.name}>
                <span>{s.icon}</span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <a href="/services" className="btn-primary centered">View All Services</a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="section-label">Patient Stories</div>
        <h2 className="section-title">What Our Patients Say</h2>
        <div className="testimonials-grid">
          <div className="testi-card">
            <p>"The doctors here are incredibly skilled and caring. My cataract surgery was seamless and recovery was fast."</p>
            <div className="testi-author">
              <div className="testi-avatar">A</div>
              <div><strong>Abebe Tadesse</strong><span>Cataract Patient</span></div>
            </div>
          </div>
          <div className="testi-card">
            <p>"Best eye clinic in Addis! My LASIK results exceeded my expectations. I can now see perfectly without glasses."</p>
            <div className="testi-author">
              <div className="testi-avatar">S</div>
              <div><strong>Sara Mulugeta</strong><span>LASIK Patient</span></div>
            </div>
          </div>
          <div className="testi-card">
            <p>"The staff is professional and welcoming. My child felt completely at ease during her eye examination."</p>
            <div className="testi-author">
              <div className="testi-avatar">M</div>
              <div><strong>Meron Bekele</strong><span>Pediatric Patient</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <h2>Ready to Improve Your Vision?</h2>
        <p>Book a consultation with our specialists today.</p>
        <a href="/login" className="btn-primary">Get Started</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/Images/logo.jpg" alt="Logo" className="logo-img" />
            <div className="logo-name">
              Burak Eye Center
              <span>Specialized Eye Care</span>
            </div>
          </div>
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </div>
          <p className="footer-copy">© 2026 Burak Specialized Eye Care Center. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
