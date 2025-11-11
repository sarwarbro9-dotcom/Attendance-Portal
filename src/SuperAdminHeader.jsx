import React from "react";
import { useNavigate } from "react-router-dom";
import "./SuperAdminDashboard.css";

function SuperAdminHeader({ superAdminProfile }) {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/SuperAdminAccount');
  };

  return (
    <header className="super-admin-header">
      <div className="header-brand">
        <div className="logo">
          <div>
            <h1 className="Att-h1">Attendance Management System</h1>
          </div>
        </div>
      </div>
      <div className="header-user">
        <div className="user-info" onClick={handleProfileClick} style={{cursor: 'pointer'}}>
          <img 
            src={superAdminProfile.photo} 
            alt={superAdminProfile.name}
            className="user-avatar"
          />
          <div className="user-details">
            <span className="user-name">{superAdminProfile.name}</span>
            <span className="user-role">Super Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export { SuperAdminHeader };