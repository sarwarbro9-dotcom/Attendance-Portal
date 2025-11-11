import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import { Sidebar } from "./Sidebar";
import { StudentData } from "./StudentData";
import { StudentSearch } from "./StudentSearch";
import {AdminHeader} from "./AdminHeader";
import "./AdminDashboard.css";  

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("students");
  const [courseFilter, setCourseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adminProfile, setAdminProfile] = useState({
    name: "Ghulam Sarwar",
    photo: "https://via.placeholder.com/40?text=GS"
  });

  useEffect(() => {
    fetchStudents();
    fetchAdminProfile();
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

  async function fetchAdminProfile() { 
    try {
      const { data, error } = await supabase
        .from("admins")
        .select("*")
        .limit(1);

      if (error) throw error;
      
      console.log("data:", data);
      
      if (data && data.length > 0) {
        const admin = data[0];
        setAdminProfile({
          name: admin.name || "Ghulam Sarwar",
          photo: admin.img_url || "https://via.placeholder.com/40?text=GS"
        });
      }
    } catch (err) {
      console.error("Error fetching admin profile:", err.message);
    }
  }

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
    <div className="admin-panel-container">
      <AdminHeader adminProfile={adminProfile} />

      <div className="admin-content-wrapper">
        <Sidebar 
          activeMenu={activeMenu} 
          setActiveMenu={setActiveMenu}
          adminProfile={adminProfile}
        />

        <div className="admin-main-content">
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
          />

          <StudentData
            students={students}
            loading={loading}
            filteredStudents={filteredStudents}
            handleMarkAttendance={handleMarkAttendance}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <footer className="admin-footer">
            <p>© 2025 Attendance Management System. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export { AdminDashboard };