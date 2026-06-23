import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");

    // Save user to localStorage (no backend needed)
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    if (existingUsers.find((u) => u.email === form.email))
      return setError("Email already registered");

    const newUser = { id: Date.now(), name: form.name, email: form.email, phone: form.phone };
    existingUsers.push({ ...newUser, password: form.password });
    localStorage.setItem("users", JSON.stringify(existingUsers));
    localStorage.setItem("token", "local_" + Date.now());
    localStorage.setItem("user", JSON.stringify(newUser));

    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect") || "/dashboard";
    window.location.href = redirect;
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <img src="/Images/logo.jpg" alt="Logo" className="auth-logo-img" />
          <h1>Burak Eye Center</h1>
          <p>Join thousands of patients who trust us with their eye health. Register in seconds.</p>
          <ul className="auth-perks">
            <li>✅ Easy online appointment booking</li>
            <li>✅ Access your medical history</li>
            <li>✅ Get reminders & follow-ups</li>
          </ul>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-box">
          <h2>Create Account</h2>
          <p className="auth-sub">Register to book your first appointment</p>

          <form onSubmit={handleSubmit}>
            <div className="auth-group">
              <label>Full Name</label>
              <input name="name" type="text" placeholder="John Doe"
                value={form.name} onChange={handleChange} required />
            </div>
            <div className="auth-row">
              <div className="auth-group">
                <label>Email Address</label>
                <input name="email" type="email" placeholder="john@email.com"
                  value={form.email} onChange={handleChange} required />
              </div>
              <div className="auth-group">
                <label>Phone Number</label>
                <input name="phone" type="tel" placeholder="+251 900 000 000"
                  value={form.phone} onChange={handleChange} />
              </div>
            </div>
            <div className="auth-row">
              <div className="auth-group">
                <label>Password</label>
                <input name="password" type="password" placeholder="••••••••"
                  value={form.password} onChange={handleChange} required />
              </div>
              <div className="auth-group">
                <label>Confirm Password</label>
                <input name="confirm" type="password" placeholder="••••••••"
                  value={form.confirm} onChange={handleChange} required />
              </div>
            </div>
            <button type="submit" className="auth-btn">Create Account</button>
            {error && <p style={{ color: "red", marginTop: 10, fontSize: "0.85rem", textAlign: "center" }}>{error}</p>}
          </form>

          <div className="auth-divider"><span>or</span></div>
          <p className="auth-switch">Already have an account?{" "}<span onClick={() => navigate("/login")}>Sign in</span></p>
          <p className="auth-switch"><span onClick={() => navigate("/")}>← Back to Home</span></p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
