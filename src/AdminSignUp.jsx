import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import { Link, useNavigate } from "react-router-dom";
import "./AdminSignUp.css";

function AdminSignUp() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
    address: "",
    email: "",
    password: "",
    img_url:""
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const Navigate = useNavigate();


  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from("Courses")
        .select("name, status")
        .eq("status", "active") 
        .order("name", { ascending: true });

      if (error) throw error;
      setCourses(data || []);
    } catch (err) {
      console.error("Error fetching courses:", err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const uploadImage = async (file) => {
    const fileName = `${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage
      .from("admins")
      .upload(fileName, file);

    if (error) {
      alert("Image upload failed!");
      console.error(error);
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from("admins")
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { name, age, course, address, email, password } = formData;

      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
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

      const { error } = await supabase.from("admins").insert([
        {
          name,
          age,
          course,
          address,
          email,
          password,
          img_url,
          user_id: authData.user?.id,
        },
      ]);

      if (error) {
        console.error(error);
        alert("Failed to save admin data!");
      } else {
        alert("Admin registered successfully!");
        Navigate("/AdminSignIn");

        setFormData({
          name: "",
          age: "",
          course: "",
          address: "",
          email: "",
          password: "",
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
    <div className="admin-signup-container">
      <div className="admin-signup-card">
        <div className="signup-header-section">
          <h1>Admin Portal</h1>
          <p>Complete Your Registration in Simple Steps</p>
        </div>

        <div className="form-section">
          <form onSubmit={handleSubmit} className="signup-form">
            <div className="form-row">
              <div className="form-group">
                <label>Admin Name</label>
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
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Course</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="course-select"
                required
              >
                <option value="">Select a course</option>
                {courses.length === 0 ? (
                  <option value="" disabled>Loading courses...</option>
                ) : (
                  courses.map((course, index) => (
                    <option key={index} value={course.name}>
                      {course.name}
                    </option>
                  ))
                )}
              </select>
              
            </div>

            <div className="form-row">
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

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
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
                  <span className="upload-text">Upload Profile Photo</span>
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
                  Creating Account...
                </>
              ) : (
                "Create Admin Account"
              )}
            </button>
          </form>

          <div className="form-footer">
            <p>
              Already have an account?{" "}
              <Link to="/AdminSignIn">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { AdminSignUp };