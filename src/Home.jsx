import React from "react";
import { Link } from "react-router-dom";
import {
  FaUserGraduate,
  FaUsersCog,
  FaBook,
  FaCalendarAlt,
  FaFileAlt,
  FaChartBar,
  FaRocket,
  FaStar,
} from "react-icons/fa";
import {Header} from "./Header";
import "./Home.css";

function Home() {
  const features = [
    {
      icon: <FaBook />,
      title: "Course Management",
      description: "Organize and track all your courses efficiently",
      color: "#36d1dc",
    },
    {
      icon: <FaCalendarAlt />,
      title: "Schedule Planner",
      description: "Plan your academic calendar with ease",
      color: "#5b86e5",
    },
    {
      icon: <FaFileAlt />,
      title: "Assignment Tracker",
      description: "Submit and track assignments seamlessly",
      color: "#f093fb",
    },
    {
      icon: <FaChartBar />,
      title: "Progress Analytics",
      description: "Monitor your academic progress with insights",
      color: "#f5576c",
    },
  ];

  const stats = [
    { number: "10K+", label: "Active Students" },
    { number: "500+", label: "Courses" },
    { number: "200+", label: "Faculty" },
    { number: "99%", label: "Satisfaction" },
  ];

  return (
    <div className="home-container">
      {/* Header Component */}
      <Header />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="trusted-badge">
          <FaStar className="star-icon" /> Trusted by Educational Institutions Worldwide
        </div>

        <h1 className="hero-title">
          Welcome to <span>EduPortal</span>
        </h1>

        <p className="hero-text">
          Your comprehensive platform for seamless education management.
          Experience the future of academic excellence with cutting-edge
          features.
        </p>

        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Portal Section */}
      <section className="portal-section">
        <h2>Choose Your Portal</h2>

        <div className="portal-cards">
          <Link to="/student" className="portal-link">
            <div className="portal-card student">
              <div className="portal-icon student-bg">
                <FaUserGraduate />
              </div>
              <h3>Student Portal</h3>
              <p>
                Access courses, submit assignments, track grades, and connect
                with faculty in one unified platform.
              </p>
              <div className="portal-btn student-btn">
                Enter Student Portal <FaRocket />
              </div>
            </div>
          </Link>

          <Link to="/AdminSignIn" className="portal-link">
            <div className="portal-card admin">
              <div className="portal-icon admin-bg">
                <FaUsersCog />
              </div>
              <h3>Admin Portal</h3>
              <p>
                Manage institution operations, faculty, courses, and student
                data with powerful administrative tools.
              </p>
              <div className="portal-btn admin-btn">
                Enter Admin Portal <FaRocket />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Powerful Features</h2>
        <div className="features-container">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon" style={{ color: f.color }}>
                {f.icon}
              </div>
              <h4>{f.title}</h4>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>
          Need help? Contact support: <b>g4771615@gmail.com</b>
        </p>
        <p className="footer-note">
          © 2024 EduPortal. All rights reserved. | Designed for Excellence in
          Education
        </p>
      </footer>
    </div>
  );
}

export { Home };