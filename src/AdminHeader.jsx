import React from "react";
import { Link } from "react-router-dom";
import "./AdminHeader.css";

function AdminHeader({ adminProfile }) {
  return (
    <nav className="admin-navbar">
      <div className="navbar-left">
        <h1 className="navbar-title">Attendance Management System</h1>
      </div>
      <div className="navbar-right">
        <Link to="/SuperAdminSignIn" className="super-admin-btn">
          Super Admin
        </Link>
        <Link to="/AdminAccount" className="admin-account-btn">
          <img 
            src={adminProfile.photo} 
            alt="Admin" 
            className="admin-photo"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/40?text=GS";
            }}
          />
        </Link>
      </div>
    </nav>
  );
}

export { AdminHeader };
