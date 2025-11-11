import React from "react";
import { FaUsers, FaUserShield, FaBook, FaCog, FaSignOutAlt } from "react-icons/fa";
import "./SuperAdminDashboard.css";

function SuperAdminSidebar({ activeMenu, setActiveMenu, superAdminProfile, onLogout }) {
  return (
    <aside className="super-admin-sidebar">
      <div className="sidebar-profile">
        <img 
          src={superAdminProfile.photo} 
          alt={superAdminProfile.name}
          className="profile-avatar"
        />
        <div className="profile-info">
          <h3>{superAdminProfile.name}</h3>
          <p>Super Admin</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-menu">
          <li 
            className={activeMenu === "students" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("students")}
          >
            <FaUsers className="nav-icon" />
            <span className="nav-text">Students</span>
          </li>
          <li 
            className={activeMenu === "admins" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("admins")}
          >
            <FaUserShield className="nav-icon" />
            <span className="nav-text">Admins</span>
          </li>
          <li 
            className={activeMenu === "courses" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("courses")}
          >
            <FaBook className="nav-icon" />
            <span className="nav-text">Courses</span>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button 
          className="logout-btn"
          onClick={onLogout}
        >
          <FaSignOutAlt className="logout-icon" />
          <span className="logout-text">Log Out</span>
        </button>
      </div>
    </aside>
  );
}

export { SuperAdminSidebar };