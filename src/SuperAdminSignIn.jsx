import React, { useState } from "react";
import { supabase } from "./supabase";
import { useNavigate, Link } from "react-router-dom";
import "./SuperAdminSignIn.css";

function SuperAdminSignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });


      if (error) {
        alert("Login failed: " + error.message);
        return;
      }

      if (data?.user) {
        alert("login successful!");
        localStorage.setItem("superAdmin", JSON.stringify(data.user));
        navigate("/SuperAdminDashboard");
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      console.error("Sign in error:", error);
      alert("Login failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="superadmin-signin-container">
      <div className="superadmin-signin-card">
        <div className="superadmin-signin-header">
          <h2>Super Admin Portal</h2>
          <p>Login to your super administrator account</p>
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
            <p>
              Don't have an account?{" "}
              <Link to="/SuperAdminSignUp">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { SuperAdminSignIn };
