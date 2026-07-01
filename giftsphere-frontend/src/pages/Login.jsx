import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser({
        email: email.trim(),
        password: password.trim(),
      });

      const { role } = response.data;
      alert("Login Successful!");

      if (role === "HR") {
        navigate("/hr");
      } else if (role === "EMPLOYEE") {
        navigate("/employee");
      } else if (role === "ORGANIZATION") {
        navigate("/org");
      } else {
        alert("Unknown role");
      }
    } catch (error) {
      console.error(error);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-side-panel">
        <div className="branding-content">
          <h1>GiftSphere</h1>
          <p className="tagline">Empowering Employee Appreciation</p>
          
          <div className="project-features">
            <div className="feature-item">
              <strong>🗳️ Democratized Gifting</strong>
              <p>Employees vote for the gifts they actually want through transparent polls.</p>
            </div>
            <div className="feature-item">
              <strong>📊 HR Management</strong>
              <p>Streamlined dashboards for HR to manage polls, staff, and gift distribution.</p>
            </div>
            <div className="feature-item">
              <strong>🏢 Enterprise Control</strong>
              <p>Complete organizational oversight with secure, role-based access control.</p>
            </div>
          </div>
        </div>
        <div className="panel-footer">
          © 2026 GiftSphere Enterprise Solutions
        </div>
      </div>

      <div className="login-form-container">
        <form onSubmit={handleLogin} className="login-card">
          <div className="card-header">
            <h2>Welcome Back</h2>
            <p>Please enter your corporate credentials</p>
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="e.g. role@name.com"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-login">Sign In to Dashboard</button>
          
          <div className="login-help">
            <p>Role-based access is automatically detected upon login.</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;