import React, { useState } from "react";
import { supabase } from "./supabase";
import { useNavigate, Link } from "react-router-dom";
import "./AdminSignIn.css";

function AdminSignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("Login failed: " + error.message);
    } else {
      alert("Login successful!");
      navigate("/AdminDashboard");
    }

    setLoading(false);
  };

  return (
    <div className="admin-signin-container">
      <div className="admin-signin-card">
        <div className="admin-signin-header">
          <h2>Admin Portal</h2>
          <p>Login to your administrator account</p>
        </div>

        <div className="signin-form-section">
          <form onSubmit={handleSignIn} className="signin-form">
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="signin-button"
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="signup-link">
            <p>Don't have an account? <Link to="/AdminSignUp">Sign Up</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { AdminSignIn };