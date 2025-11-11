import React from "react";
import "./StudentData.css";
import { CiTextAlignCenter } from "react-icons/ci";

function StudentData({ 
  students, 
  loading, 
  filteredStudents, 
  handleMarkAttendance,
  searchTerm,
  onSearchChange 
}) {
  
  if (loading) {
    return <p className="loading-text">Loading students...</p>;
  }

  return (
    <div className="attendance-table-container">
      {filteredStudents.length > 0 ? (
        <table className="attendance-table">
          <thead>
            <tr>
              <th>C.no</th>
              <th>Image</th>
              <th>Name</th>
              <th>F.Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>CNIC</th>
              <th>Attendance</th>
              <th className="Stth">Mark</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>
                  <img
                    src={student.photo}
                    alt="student"
                    className="student-photo"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/100?text=No+Image";
                    }}
                  />
                </td>
                <td>{student.name}</td>
                <td>{student.fname}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
                <td>{student.cnic}</td>
                <td
                  className={`attendance-status ${
                    student.attendance?.toLowerCase()
                  }`}
                >
                  {student.attendance || "—"}
                </td>
                <td>
                  <div className="attendance-mark">
                    <button
                      className="mark-btn mark-present"
                      onClick={() =>
                        handleMarkAttendance(student.id, "Present")
                      }
                    >
                      Present
                    </button>
                    <button
                      className="mark-btn mark-absent"
                      onClick={() =>
                        handleMarkAttendance(student.id, "Absent")
                      }
                    >
                      Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="no-students-found">
          <p>No students found</p>
        </div>
      )}
    </div>
  );
}

export {StudentData};