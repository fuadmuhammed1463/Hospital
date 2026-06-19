import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) { navigate("/login"); return; }
    fetch("http://localhost:5000/api/appointments/my", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => { setAppointments(data); setLoading(false); })
      .catch(() => { setError("Failed to load appointments."); setLoading(false); });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const statusColor = { pending: "#f59e0b", confirmed: "#38b000", cancelled: "#ef4444" };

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
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      <div className="dashboard">
        {/* Welcome */}
        <div className="dash-header">
          <div>
            <h1>Welcome, {user?.name} 👋</h1>
            <p>{user?.email}</p>
          </div>
          <a href="/contact" className="new-appt-btn">+ New Appointment</a>
        </div>

        {/* Stats */}
        <div className="dash-stats">
          <div className="dash-stat-card">
            <h3>{appointments.length}</h3>
            <p>Total Appointments</p>
          </div>
          <div className="dash-stat-card">
            <h3>{appointments.filter((a) => a.status === "pending").length}</h3>
            <p>Pending</p>
          </div>
          <div className="dash-stat-card">
            <h3>{appointments.filter((a) => a.status === "confirmed").length}</h3>
            <p>Confirmed</p>
          </div>
          <div className="dash-stat-card">
            <h3>{appointments.filter((a) => a.status === "cancelled").length}</h3>
            <p>Cancelled</p>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="dash-table-box">
          <h2>My Appointments</h2>
          {loading ? (
            <p className="dash-msg">Loading...</p>
          ) : error ? (
            <p className="dash-msg error">{error}</p>
          ) : appointments.length === 0 ? (
            <div className="dash-empty">
              <p>No appointments yet.</p>
              <a href="/contact" className="new-appt-btn">Book Now</a>
            </div>
          ) : (
            <table className="dash-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a, i) => (
                  <tr key={a._id}>
                    <td>{i + 1}</td>
                    <td>{a.subject || "—"}</td>
                    <td className="dash-msg-cell">{a.message}</td>
                    <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span className="dash-status" style={{ background: statusColor[a.status] + "22", color: statusColor[a.status] }}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 Burak Specialized Eye Care Center</p>
      </footer>
    </div>
  );
}

export default Dashboard;
