import React, { useState } from "react";
import { supabase } from "./supabase";
import { useNavigate } from "react-router-dom";
import "./AddingAdmin.css";

function AddingAdmin() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
    email: "",
    password: "",
    address: "",
    photo: null
  });
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        photo: file
      }));

      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImage = async (file) => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `admin-photos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('admins')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('admins')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let img_url = null;

      if (formData.photo) {
        img_url = await uploadImage(formData.photo);
      }

      const adminData = {
        name: formData.name,
        age: formData.age ? +formData.age : null,
        course: formData.course || null,
        email: formData.email || null,
        password: formData.password || null,
        address: formData.address || null,
        img_url: img_url,
        created_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('admins')
        .insert([adminData])
        .select();

      if (error) throw error;

      alert('Admin account created successfully!');
      navigate('/SuperAdminDashboard');

    } catch (error) {
      console.error('Error adding admin:', error);
      alert('Failed to create admin account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="adding-admin-container">
      <div className="admin-registration-card">
        <div className="registration-header">
          <h1 className="portal-title">EduPortal</h1>
          <div className="admin-portal-section">
            <h2>Add New Admin</h2>
            <p>Complete Your Registration in Simple Steps</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="admin-registration-form">
          <div className="input-row">
            <div className="input-group">
              <label className="section-label">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="form-input"
                placeholder="Enter full name"
              />
            </div>
            <div className="input-group">
              <label className="section-label">Age</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                min="18"
                max="65"
                className="form-input"
                placeholder="Enter age"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="section-label">COURSE</label>
            <input
              type="text"
              name="course"
              value={formData.course}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter your course"
            />
          </div>

          <div className="input-row">
            <div className="input-group">
              <label className="section-label">EMAIL ADDRESS</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="form-input"
                placeholder="Enter your email address"
              />
            </div>
            <div className="input-group">
              <label className="section-label">PASSWORD</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                minLength="6"
                className="form-input"
                placeholder="Create a strong password"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="section-label">ADDRESS</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter your complete address"
            />
          </div>

          <div className="input-group">
            <label className="section-label">UPLOAD PROFILE PHOTO</label>
            <div className="upload-section">
              <input
                type="file"
                id="photo"
                name="photo"
                onChange={handleFileChange}
                accept="image/*"
                className="file-input"
              />
              <label htmlFor="photo" className="upload-label">
                <span className="upload-icon">+</span>
                <span className="upload-text">Upload Profile Photo</span>
              </label>
              
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                </div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Creating Admin Account..." : "Create Admin Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export { AddingAdmin };