import React from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabase";
import { 
  FaTachometerAlt, 
  FaUsers, 
  FaClipboardCheck, 
  FaSignOutAlt
} from "react-icons/fa";
import "./Sidebar.css";

function Sidebar({ activeMenu, setActiveMenu, adminProfile }) {
  const navigate = useNavigate();

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
    { id: "students", label: "Students", icon: <FaUsers /> },
    { id: "attendance", label: "Attendance", icon: <FaClipboardCheck /> },
    { id: "logout", label: "Logout", icon: <FaSignOutAlt /> },
  ];

  async function handleLogout() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      navigate("/");
    } catch (err) {
      console.error("Error logging out:", err.message);
      alert("Failed to log out!");
    }
  }


  function handleMenuClick(id) {
    if (id === "logout") {
      handleLogout();
    } else {
      setActiveMenu(id);
    }
  }

  return (
    <div className="admin-sidebar">
      <div className="admin-profile">
        <img 
          src={adminProfile.photo} 
          alt="Admin" 
          className="profile-photo"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/80?text=GS";
          }}
        />
        <h1>{adminProfile.name}</h1>
        <p>Manage student attendance and view student information</p>
      </div>

      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-item ${activeMenu === item.id ? "active" : ""}`}
            onClick={() => handleMenuClick(item.id)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export { Sidebar };
