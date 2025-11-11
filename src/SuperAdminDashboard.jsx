import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import "./SuperAdminDashboard.css";
import { StudentSearch } from "./StudentSearch";
import { StudentData } from "./StudentData";
import { SuperAdminHeader } from "./SuperAdminHeader";
import { SuperAdminSidebar } from "./SuperAdminSidebar";
import { AddingAdmin } from "./AddingAdmin";
import { AddingCourse } from "./AddingCourse";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEdit, FaTrash, FaBook, FaUserPlus, FaUsers, FaBookReader } from "react-icons/fa";

function SuperAdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("students");
  const [courseFilter, setCourseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [superAdminProfile, setSuperAdminProfile] = useState({
    name: "Super Admin",
    photo: "https://via.placeholder.com/40?text=SA"
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
    fetchAdmins();
    fetchCourses();
    fetchSuperAdminProfile();
  }, []);

  async function fetchStudents() {
    try {
      setLoading(true);
      const { data, error } = await supabase.from("students").select("*");
      if (error) throw error;

      const studentsWithImage = data.map((student) => ({
        ...student,
        photo: student.img_url || "https://via.placeholder.com/100?text=No+Image",
      }));

      setStudents(studentsWithImage);
    } catch (err) {
      console.error("Error fetching students:", err.message);
      alert("Failed to load students data!");
    } finally {
      setLoading(false);
    }
  }

  async function fetchAdmins() {
    try {
      const { data, error } = await supabase.from("admins").select("*");
      if (error) throw error;
      setAdmins(data || []);
    } catch (err) {
      console.error("Error fetching admins:", err.message);
    }
  }

  async function fetchCourses() {
    try {
      const { data, error } = await supabase.from("Courses").select("*");
      if (error) throw error;
      setCourses(data || []);
    } catch (err) {
      console.error("Error fetching courses:", err.message);
    }
  }

  async function fetchSuperAdminProfile() {
    try {
      const { data, error } = await supabase
        .from("SuperAdmins")
        .select("*")
        .limit(1);

      if (error) throw error;
      
      if (data && data.length > 0) {
        const admin = data[0];
        setSuperAdminProfile({
          name: admin.name || "Super Admin",
          photo: admin.img_url || "https://via.placeholder.com/40?text=SA"
        });
      }
    } catch (err) {
      console.error("Error fetching super admin profile:", err.message);
    }
  }

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      localStorage.removeItem("supabase.auth.token");
      navigate("/SuperAdminSignIn");
      console.log("Logged out successfully");
    } catch (error) {
      console.error("Error logging out:", error.message);
      alert("Failed to logout. Please try again.");
    }
  };

  async function handleMarkAttendance(id, status) {
    try {
      const { error } = await supabase
        .from("students")
        .update({ attendance: status })
        .eq("id", id);

      if (error) throw error;

      setStudents((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, attendance: status } : s
        )
      );
    } catch (err) {
      console.error("Error marking attendance:", err.message);
      alert("Failed to mark attendance!");
    }
  }

  async function handleAddAdmin(newAdmin) {
    try {
      const { data, error } = await supabase
        .from("admins")
        .insert([{ ...newAdmin, role: "admin" }])
        .select();

      if (error) throw error;

      setAdmins(prev => [...prev, data[0]]);
      alert("Admin added successfully!");
    } catch (err) {
      console.error("Error adding admin:", err.message);
      alert("Failed to add admin!");
    }
  }

  async function handleAddCourse(newCourse) {
    try {
      const { data, error } = await supabase
        .from("Courses")
        .insert([newCourse])
        .select();

      if (error) throw error;

      setCourses(prev => [...prev, data[0]]);
      alert("Course added successfully!");
    } catch (err) {
      console.error("Error adding course:", err.message);
    }
  }

  async function handleDeleteCourse(courseId) {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    try {
      const { error } = await supabase
        .from("Courses")
        .delete()
        .eq("id", courseId);

      if (error) throw error;

      setCourses(prev => prev.filter(course => course.id !== courseId));
      alert("Course deleted successfully!");
    } catch (err) {
      console.error("Error deleting course:", err.message);
      alert("Failed to delete course!");
    }
  }

  const filteredStudents = students.filter((student) => {
    const matchesCourse =
      courseFilter === "all" || student.course?.toLowerCase() === courseFilter;
    const matchesStatus =
      statusFilter === "all" || student.attendance?.toLowerCase() === statusFilter;
    const matchesSearch =
      student.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      student.fname?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      student.cnic?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCourse && matchesStatus && matchesSearch;
  });

  return (
    <div className="super-admin-panel-container">
      <SuperAdminHeader superAdminProfile={superAdminProfile} />

      <div className="super-admin-content-wrapper">
        <SuperAdminSidebar 
          activeMenu={activeMenu} 
          setActiveMenu={setActiveMenu}
          superAdminProfile={superAdminProfile}
          onLogout={handleLogout}
        />

        <div className="super-admin-main-content">
          {activeMenu === "students" && (
            <>
              <div className="content-header">
                <h2>Student Attendance Management</h2>
                <p>Manage and track student attendance records</p>
              </div>

              <StudentSearch
                courseFilter={courseFilter}
                setCourseFilter={setCourseFilter}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                courses={courses}
              />

              <StudentData
                students={students}
                loading={loading}
                filteredStudents={filteredStudents}
                handleMarkAttendance={handleMarkAttendance}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            </>
          )}

          {activeMenu === "admins" && (
            <div className="content-section">
              <div className="content-header">
                <h2>Admin Management</h2>
                <p>Manage all administrator accounts and permissions</p>
              </div>

              <div className="admin-controls">
                <button className="btn-primary" onClick={() => navigate("/AddAdmin")}>
                  <FaUserPlus className="btn-icon" />
                  Add New Admin
                </button>
              </div>

              <div className="admin-list">
                {admins.map(admin => (
                  <div key={admin.id} className="admin-card">
                    <div className="admin-avatar">
                      <img className="AdminAvatar" src={admin.img_url} alt={admin.name} />
                    </div>
                    <div className="admin-details">
                      <h4>{admin.name || 'Unknown Admin'}</h4>
                      <p>{admin.role || 'Admin'}</p>
                      <span className={`admin-status ${admin.status || 'active'}`}>
                        {admin.status || 'Active'}
                      </span>
                    </div>
                    <div className="admin-actions">
                      <button className="action-btn edit" title="Edit Admin">
                        <FaEdit />
                      </button>
                      <button className="action-btn delete" title="Delete Admin">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeMenu === "courses" && (
            <div className="content-section">
              <div className="content-header">
                <h2>Course Management</h2>
                <p>Create and manage all courses in the system</p>
              </div>

              <div className="course-management">
                <div className="course-form-card">
                  <h3>Create New Course</h3>
                  <AddingCourse onAddCourse={handleAddCourse} />
                </div>

                <div className="existing-courses">
                  <h3>Existing Courses ({courses.length})</h3>
                  <div className="courses-list">
                    {courses.length === 0 ? (
                      <div className="no-courses">
                        <FaBookReader className="no-courses-icon" />
                        <p>No courses found. Create your first course!</p>
                      </div>
                    ) : (
                      courses.map(course => (
                        <div key={course.id} className="course-item">
                          <div className="course-icon">
                            <FaBook />
                          </div>
                          <div className="course-info">
                            <h4>{course.name}</h4>
                            <p>
                              Status: <span className={`status-badge ${course.status}`}>
                                {course.status}
                              </span>
                            </p>
                            <small>Created: {new Date(course.created_at).toLocaleDateString()}</small>
                          </div>
                          <div className="course-actions">
                            <button className="action-btn view" title="View Course">
                              <FaEye />
                            </button>
                            <button className="action-btn edit" title="Edit Course">
                              <FaEdit />
                            </button>
                            <button 
                              className="action-btn delete" 
                              title="Delete Course"
                              onClick={() => handleDeleteCourse(course.id)}
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          <footer className="super-admin-footer">
            <p>© 2025 Attendance Management System. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export { SuperAdminDashboard };