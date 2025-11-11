import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import "./AdminAccount.css";

function AdminAccount() {
  const [adminData, setAdminData] = useState(null);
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
    fetchAdminData();
  }, []);

  async function fetchAdminData() {
    try {
      const { data, error } = await supabase
        .from("admins")
        .select("*")
        .limit(1)
        .single();

      if (error) throw error;

      if (data) {
        setAdminData(data);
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
      console.error("Error fetching admin data:", err.message);
      alert("Failed to load admin data!");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateAdmin() {
    try {
      if (!adminData?.id) {
        alert("No admin data found to update!");
        return;
      }

      const { error } = await supabase
        .from("admins")
        .update(formData)
        .eq("id", adminData.id);

      if (error) throw error;


      const { data } = await supabase
        .from("admins")
        .select("*")
        .eq("id", adminData.id)
        .single();

      setAdminData(data);
      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating admin:", err.message);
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
        .from('admins')
        .upload(fileName, file);

      if (uploadError) throw uploadError;


      const { data: { publicUrl } } = supabase.storage
        .from('admins')
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase
        .from("admins")
        .update({ img_url: publicUrl })
        .eq("id", adminData.id);

      if (updateError) throw updateError;


      setFormData(prev => ({ ...prev, img_url: publicUrl }));
      setAdminData(prev => ({ ...prev, img_url: publicUrl }));
      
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
      <div className="admin-account-loading">
        <div className="loading-spinner"></div>
        <p>Loading admin data...</p>
      </div>
    );
  }

  if (!adminData) {
    return (
      <div className="admin-account-container">
        <div className="error-state">
          <h2>No Admin Data Found</h2>
          <p>Please check if you have admin data in your database.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-account-container">
      <div className="admin-account-card">
        <div className="account-header">
          <h1>Admin Profile</h1>
          <p>Manage your account information</p>
        </div>

        <div className="profile-section">
          <div className="profile-image-section">
            <div className="image-container">
              <img 
                src={adminData.img_url || "https://via.placeholder.com/150?text=Admin"} 
                alt="Admin Profile" 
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
              <h2 className="admin-name">{adminData.name || "Admin User"}</h2>
              <p className="admin-role">Administrator</p>
              <p className="admin-email">{adminData.email || "No email provided"}</p>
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
                  onClick={handleUpdateAdmin}
                >
                  Save Changes
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      name: adminData.name || "",
                      age: adminData.age || "",
                      course: adminData.course || "",
                      address: adminData.address || "",
                      email: adminData.email || "",
                      img_url: adminData.img_url || ""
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
                <span>{adminData.name || "Not provided"}</span>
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
                <span>{adminData.age || "Not provided"}</span>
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
                <span>{adminData.course || "Not provided"}</span>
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
                <span>{adminData.address || "Not provided"}</span>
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
                <span>{adminData.email || "Not provided"}</span>
              )}
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Admin ID</div>
            <div className="detail-value">
              <span className="admin-id">{adminData.id}</span>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-label">Member Since</div>
            <div className="detail-value">
              <span>
                {adminData.created_at ? new Date(adminData.created_at).toLocaleDateString('en-US', {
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

export { AdminAccount };