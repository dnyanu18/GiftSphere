import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { addEmployee, getEmployees, deleteEmployee } from "../../api/hrApi";
import "./Dashboard.css";
import "./ManageEmployee.css";

const ManageEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  const handleAdd = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    await addEmployee(form);
    setForm({ name: "", email: "", password: "" });
    loadEmployees();
  };

  // 🔥 DELETE EMPLOYEE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    await deleteEmployee(id);
    loadEmployees();
  };

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="HR" />
        <div className="dashboard-content">
          <div className="manage-employee-container">
            <h2 className="manage-employee-title">Manage Employees</h2>

            <div className="manage-employee-card">
              <h3>Add Employee</h3>
              <div className="manage-employee-form">
                <input placeholder="Employee Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input placeholder="Employee Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input type="password" placeholder="Password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} />
                <button onClick={handleAdd}>Add Employee</button>
              </div>
            </div>

            <div className="manage-employee-card">
              <h3>Employee List</h3>

              {employees.length === 0 ? (
                <p>No employees found</p>
              ) : (
                <ul className="manage-employee-list">
                  {employees.map(emp => (
                    <li key={emp.id} className="manage-employee-item">
                      <span>{emp.name}</span>
                      <span>{emp.email}</span>
                      <button className="delete-btn"
                        onClick={() => handleDelete(emp.id)}>
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManageEmployees;
