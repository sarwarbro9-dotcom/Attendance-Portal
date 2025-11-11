import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import "./SuperAdminAccount.css";

function SuperAdminAccount() {
  const [superAdminData, setSuperAdminData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
    address: "",
    email: "",
    img_url: ""
  });

  useEffect(() => {
    fetchSuperAdminData();
  }, []);

  async function fetchSuperAdminData() {
    try {
      const { data, error } = await supabase
        .from("SuperAdmins")
        .select("*")
        .limit(1)
        .single();

      if (error) throw error;

      if (data) {
        setSuperAdminData(data);
        setFormData({
          name: data.name || "",
          age: data.age || "",
          course: data.course || "",
          address: data.address || "",
          email: data.email || "",
          img_url: data.img_url || ""
        });
      }
    } catch (err) {
      console.error("Error fetching super admin data:", err.message);
      alert("Failed to load super admin data!");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateSuperAdmin() {
    try {
      if (!superAdminData?.id) {
        alert("No super admin data found to update!");
        return;
      }

      const { error } = await supabase
        .from("SuperAdmins")
        .update(formData)
        .eq("id", superAdminData.id);

      if (error) throw error;

      const { data } = await supabase
        .from("SuperAdmins")
        .select("*")
        .eq("id", superAdminData.id)
        .single();

      setSuperAdminData(data);
      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating super admin:", err.message);
      alert("Failed to update profile!");
    }
  }

  async function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('superadmins')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('superadmins')
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase
        .from("SuperAdmins")
        .update({ img_url: publicUrl })
        .eq("id", superAdminData.id);

      if (updateError) throw updateError;

      setFormData(prev => ({ ...prev, img_url: publicUrl }));
      setSuperAdminData(prev => ({ ...prev, img_url: publicUrl }));
      
      alert("Profile picture updated successfully!");
    } catch (err) {
      console.error("Error uploading image:", err.message);
      alert("Failed to upload image!");
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="super-admin-account-loading">
        <div className="loading-spinner"></div>
        <p>Loading super admin data...</p>
      </div>
    );
  }

  if (!superAdminData) {
    return (
      <div className="super-admin-account-container">
        <div className="error-state">
          <h2>No Super Admin Data Found</h2>
          <p>Please check if you have super admin data in your database.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="super-admin-account-container">
      <div className="super-admin-account-card">
        <div className="account-header">
          <h1>Super Admin Profile</h1>
          <p>Manage your account information</p>
        </div>

        <div className="profile-section">
          <div className="profile-image-section">
            <div className="image-container">
              <img 
                src={superAdminData.img_url || "https://via.placeholder.com/150?text=Super+Admin"} 
                alt="Super Admin Profile" 
                className="profile-image"
              />
              {editing && (
                <div className="image-upload-overlay">
                  <label htmlFor="profile-image-upload" className="upload-label">
                    <span className="upload-icon">📷</span>
                    Change Photo
                  </label>
                  <input
                    id="profile-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </div>
              )}
            </div>
            
            <div className="profile-info">
              <h2 className="super-admin-name">{superAdminData.name || "Super Admin User"}</h2>
              <p className="super-admin-role">Super Administrator</p>
              <p className="super-admin-email">{superAdminData.email || "No email provided"}</p>
            </div>
          </div>

          <div className="action-buttons">
            {!editing ? (
              <button 
                className="btn btn-primary"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button 
                  className="btn btn-success"
                  onClick={handleUpdateSuperAdmin}
                >
                  Save Changes
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      name: superAdminData.name || "",
                      age: superAdminData.age || "",
                      course: superAdminData.course || "",
                      address: superAdminData.address || "",
                      email: superAdminData.email || "",
                      img_url: superAdminData.img_url || ""
                    });
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="details-section">
          <div className="detail-row">
            <div className="detail-label">Full Name</div>
            <div className="detail-value">
              {editing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="edit-input"
                  placeholder="Enter your full name"
                />
              ) : (
                <span>{superAdminData.name || "Not provided"}</span>
              )}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Age</div>
            <div className="detail-value">
              {editing ? (
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className="edit-input"
                  placeholder="Enter your age"
                />
              ) : (
                <span>{superAdminData.age || "Not provided"}</span>
              )}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Course</div>
            <div className="detail-value">
              {editing ? (
                <input
                  type="text"
                  value={formData.course}
                  onChange={(e) => handleInputChange('course', e.target.value)}
                  className="edit-input"
                  placeholder="Enter your course"
                />
              ) : (
                <span>{superAdminData.course || "Not provided"}</span>
              )}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Address</div>
            <div className="detail-value">
              {editing ? (
                <textarea
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="edit-textarea"
                  placeholder="Enter your address"
                  rows="3"
                />
              ) : (
                <span>{superAdminData.address || "Not provided"}</span>
              )}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Email</div>
            <div className="detail-value">
              {editing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="edit-input"
                  placeholder="Enter your email"
                />
              ) : (
                <span>{superAdminData.email || "Not provided"}</span>
              )}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Super Admin ID</div>
            <div className="detail-value">
              <span className="super-admin-id">{superAdminData.id}</span>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Member Since</div>
            <div className="detail-value">
              <span>
                {superAdminData.created_at ? new Date(superAdminData.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }) : "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { SuperAdminAccount };