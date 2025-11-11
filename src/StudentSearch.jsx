import React from "react";
import "./StudentSearch.css";

function StudentSearch({ 
  courseFilter, 
  setCourseFilter, 
  statusFilter, 
  setStatusFilter, 
  searchTerm, 
  setSearchTerm 
}) {
  
  const courses = [
    "All Courses",
    "Computer Science",
    "Business Administration",
    "Electrical Engineering",
    "Mechanical Engineering",
  ];
  
  const statuses = ["All Status", "Present", "Absent", "Late"];

  return (
    <div className="filters-section">
      <div className="filters-row">
        <div className="filter-group">
          <label>Course</label>
          <select
            className="filter-select"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
          >
            {courses.map((course) => (
              <option key={course} value={course.toLowerCase()}>
                {course}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Status</label>
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {statuses.map((status) => (
              <option key={status} value={status.toLowerCase()}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Search</label>
          <input
            type="text"
            className="search-input"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export {StudentSearch};