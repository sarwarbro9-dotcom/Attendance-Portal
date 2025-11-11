import React, { useState } from "react";
import { supabase } from "./supabase";
import { Link, useNavigate } from "react-router-dom";
import "./SuperAdminSignUp.css";

function SuperAdminSignUp() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    password: "",
    address: ""
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const uploadImage = async (file) => {
    const fileName = `${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage
      .from("SuperAdmins")
      .upload(fileName, file);

    if (error) {
      alert("Image upload failed!");
      console.error(error);
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from("SuperAdmins")
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { name, age, phone, email, password, address } = formData;


      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password
      });

      if (authError) {
        alert("Sign-up error: " + authError.message);
        setLoading(false);
        return;
      }

      let img_url = null;
      if (file) {
        img_url = await uploadImage(file);
      }


      const { error } = await supabase.from("SuperAdmins").insert([
        {
          name,
          age: +age,
          phone,
          email,
          password,
          address,
          img_url,
          user_id: authData.user?.id,
          created_at: new Date().toISOString()
        },
      ]);

      if (error) {
        console.error(error);
        alert("Failed to save data!");
      } else {
        alert("SignUp successfully!");
        navigate("/SuperAdminSignIn");


        setFormData({
          name: "",
          age: "",
          phone: "",
          email: "",
          password: "",
          address: ""
        });
        setFile(null);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div className="superadmin-signup-container">
      <div className="superadmin-signup-card">
        <div className="signup-header-section">
          <h1>Super Admin Portal</h1>
          <p>Complete Your Registration in Simple Steps</p>
        </div>

        <div className="form-section">
          <form onSubmit={handleSubmit} className="signup-form">
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  name="age"
                  placeholder="Enter age"
                  value={formData.age}
                  onChange={handleChange}
                  min="18"
                  max="100"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="6"
                  required
                />
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                placeholder="Enter your complete address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Upload Profile Photo</label>
              <div className="image-upload-section">
                <div className="upload-placeholder">
                  <span className="upload-icon">+</span>
                  <span className="upload-text">Profile Photo</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="image-input"
                />
                {file && (
                  <div className="file-info">
                    <span className="file-name">{file.name}</span>
                  </div>
                )}
              </div>
            </div>

            <button type="submit" disabled={loading} className="submit-button">
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Creating Super Admin Account...
                </>
              ) : (
                "Create Super Admin Account"
              )}
            </button>
          </form>

          <div className="form-footer">
            <p>
              Already have an account?{" "}
              <Link to="/SuperAdminSignIn">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { SuperAdminSignUp };