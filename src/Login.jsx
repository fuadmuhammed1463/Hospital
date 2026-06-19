import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch {
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <img src="/Images/logo.jpg" alt="Logo" className="auth-logo-img" />
          <h1>Burak Eye Center</h1>
          <p>Your vision is our mission. Sign in to book your appointment with our specialists.</p>
          <ul className="auth-perks">
            <li>✅ Easy online appointment booking</li>
            <li>✅ Access your medical history</li>
            <li>✅ Get reminders & follow-ups</li>
          </ul>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-box">
          <h2>Welcome Back</h2>
          <p className="auth-sub">Sign in to book your appointment</p>

          <form onSubmit={handleSubmit}>
            <div className="auth-group">
              <label>Email Address</label>
              <input name="email" type="email" placeholder="john@email.com"
                value={form.email} onChange={handleChange} required />
            </div>
            <div className="auth-group">
              <label>Password</label>
              <input name="password" type="password" placeholder="••••••••"
                value={form.password} onChange={handleChange} required />
            </div>
            <div className="auth-forgot">
              <a href="#">Forgot password?</a>
            </div>
            <button type="submit" className="auth-btn">Sign In</button>
            {error && <p style={{color:"red",marginTop:10,fontSize:"0.85rem",textAlign:"center"}}>{error}</p>}
          </form>

          <div className="auth-divider"><span>or</span></div>

          <p className="auth-switch">
            Don't have an account?{" "}
            <span onClick={() => navigate("/signup")}>Create one</span>
          </p>
          <p className="auth-switch">
            <span onClick={() => navigate("/")}>← Back to Home</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
