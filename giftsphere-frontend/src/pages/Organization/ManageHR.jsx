import React, { useEffect, useState } from "react";
import { addHr, getHrs, deleteHr } from "../../api/orgApi";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./ManageHR.css";

const ManageHR = () => {
  const [hrs, setHrs] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  useEffect(() => {
    loadHrs();
  }, []);

  const loadHrs = async () => {
    try {
      const res = await getHrs();
      setHrs(res.data);
    } catch (err) {
      console.error("Failed to load HRs", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }
    await addHr(form);
    setForm({ name: "", email: "", password: "" });
    loadHrs();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this HR manager?")) return;
    await deleteHr(id);
    loadHrs();
  };

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="ORGANIZATION" />
        <div className="dashboard-content">
          <div className="manage-hr-header">
            <button className="back-link" onClick={() => navigate("/org")}>← Back to Dashboard</button>
            <h2>Manage HR Staff</h2>
            <p>Create and oversee HR accounts for your organization.</p>
          </div>

          <div className="manage-hr-grid">
            {/* Left Column: Form */}
            <div className="manage-hr-card form-section">
              <h3>Add New HR Manager</h3>
              <form className="hr-form" onSubmit={handleAdd}>
                <div className="form-input-group">
                  <label>Full Name</label>
                  <input 
                    placeholder="John Doe"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })} 
                  />
                </div>
                <div className="form-input-group">
                  <label>Email Address</label>
                  <input 
                    placeholder="hr@company.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })} 
                  />
                </div>
                <div className="form-input-group">
                  <label>Access Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })} 
                  />
                </div>
                <button type="submit" className="add-btn">Create HR Account</button>
              </form>
            </div>

            {/* Right Column: List */}
            <div className="manage-hr-card list-section">
              <h3>HR  List</h3>
              <div className="hr-list-container">
                {hrs.length > 0 ? (
                  hrs.map(hr => (
                    <div key={hr.id} className="hr-list-item">
                      <div className="hr-info">
                        <span className="hr-name">{hr.name}</span>
                        <span className="hr-email">{hr.email}</span>
                      </div>
                      <button className="delete-btn" onClick={() => handleDelete(hr.id)}>
                        Delete
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="empty-msg">No HR managers added yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageHR;