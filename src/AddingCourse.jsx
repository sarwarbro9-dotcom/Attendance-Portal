import React, { useState } from "react";
import { supabase } from "./supabase";
import "./SuperAdminDashboard.css";

function AddingCourse({ onAddCourse }) {
  const [formData, setFormData] = useState({
    name: '',
    status: 'active'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {

      const { data, error } = await supabase
        .from('Courses')
        .insert([
          {
            name: formData.name,
            status: formData.status,
            created_at: new Date().toISOString()
          }
        ])
        .select();

      if (error) throw error;


      if (onAddCourse) {
        onAddCourse(data[0]);
      }


      setFormData({ name: '', status: 'active' });
      
      alert('Course successfully added!');

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="course-form">
      <div className="form-group">
        <label>Course Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          placeholder="Enter course name"
          required
          className="form-input"
        />
      </div>
      
      <div className="form-group">
        <label>Course Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value})}
          className="form-select"
          required
        >
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      
      <button 
        type="submit" 
        className="btn-primary"
        disabled={loading}
      >
        {loading ? "Adding Course..." : "Create Course"}
      </button>
    </form>
  );
}

export { AddingCourse };