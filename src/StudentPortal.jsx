import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import * as XLSX from "xlsx";
import "./StudentPortal.css";

function StudentPortal() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    fname: "",
    age: "",
    cnic: "",
    email: "",
    password: "",
    course: "",
    address: "",
    phone: "",
  });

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

  const uploadImage = async (file) => {
    const fileName = `${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage
      .from("students")
      .upload(fileName, file);

    if (error) {
      alert("Image upload failed!");
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from("students")
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  };

  const downloadExcel = (studentData) => {
    const worksheet = XLSX.utils.json_to_sheet([studentData]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Student Data");
    XLSX.writeFile(workbook, `${studentData.name}_Registration.xlsx`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = null;
    if (file) {
      imageUrl = await uploadImage(file);
    }

    const { data, error } = await supabase.from("students").insert([
      {
        ...formData,
        img_url: imageUrl,
      },
    ]);

    if (error) {
      alert("Error submitting form!");
    } else {
      alert("Student Registered Successfully!");

      downloadExcel({ ...formData, image_url: imageUrl });

      setFormData({
        name: "",
        fname: "",
        age: "",
        cnic: "",
        email: "",
        password: "",
        course: "",
        address: "",
        phone: "",
      });
      setFile(null);
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="student-portal-container">
      <div className="student-portal-card">
        <div className="student-header-section">
          <h1>Student Portal</h1>
          <p>Complete Your Registration in Simple Steps</p>
        </div>

        <div className="student-form-section">
          <form onSubmit={handleSubmit} className="student-form">
            <div className="form-row">
              <div className="form-group">
                <label>Student Name</label>
                <input
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Father Name</label>
                <input
                  name="fname"
                  placeholder="Enter father name"
                  value={formData.fname}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Age</label>
                <input
                  name="age"
                  type="number"
                  placeholder="Enter age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>CNIC</label>
              <input
                name="cnic"
                placeholder="XXXXX-XXXXXXX-X"
                value={formData.cnic}
                onChange={handleChange}
                required
              />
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

            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                placeholder="Enter your complete address"
                value={formData.address}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label>Profile Picture</label>
              <div className="file-upload-wrapper">
                <label className={`file-upload-label ${file ? "has-file" : ""}`}>
                  {file ? "✓ File Selected" : "Choose Profile Picture"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="file-input"
                  />
                </label>
                {file && <div className="file-name">{file.name}</div>}
              </div>
            </div>

            <button type="submit" disabled={loading} className="submit-button">
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Registering...
                </>
              ) : (
                "Register Student"
              )}
            </button>
          </form>

          <div className="form-footer">
            <p>© 2024 Student Portal | All Rights Reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { StudentPortal };