import React, { useState } from 'react';
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      setSent(true);
    } catch {
      setError("Server error. Please try again.");
    }
  };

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
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We're here to help — reach out anytime</p>
      </section>

      {/* Info Cards */}
      <section className="contact-info">
        <div className="info-card">
          <span>📍</span>
          <h3>Address</h3>
          <p>123 Eye Care Megenagna Street, Medical District, Ethiopia</p>
        </div>
        <div className="info-card">
          <span>📞</span>
          <h3>Phone</h3>
          <p>+251 910 000 0000</p>
          <p>+251 911 000 0000</p>
        </div>
        <div className="info-card">
          <span>✉️</span>
          <h3>Email</h3>
          <p>info@burakeyecenter.com</p>
          <p>support@burakeyecenter.com</p>
        </div>
        <div className="info-card">
          <span>🕐</span>
          <h3>Working Hours</h3>
          <p>Mon – Fri: 8:00 AM – 8:00 PM</p>
          <p>Sat – Sun: 9:00 AM – 5:00 PM</p>
        </div>
      </section>

      {/* Form + Map */}
      <section className="contact-main">
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>
          {sent ? (
            <div className="success-msg">
              ✅ Your message has been sent! We'll get back to you shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input name="email" type="email" placeholder="john@email.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input name="phone" type="tel" placeholder="+90 212 000 0000" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange} required>
                    <option value="">Select a subject</option>
                    <option>Book Appointment</option>
                    <option>General Inquiry</option>
                    <option>Emergency</option>
                    <option>Feedback</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" rows="5" placeholder="Write your message here..." value={form.message} onChange={handleChange} required />
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
              {error && <p style={{color:"red",marginTop:10,fontSize:"0.85rem"}}>{error}</p>}
            </form>
          )}
        </div>

        <div className="contact-map">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.519!2d38.7968!3d9.0248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sMegenagna%2C%20Addis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2set!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: 12 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Burak Specialized Eye Care Center</p>
      </footer>
    </div>
  );
}

export default Contact;
