import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import {
  assignGift,
  getEmployees,
  getLatestPollResult
} from "../../api/giftApi";
import "./Dashboard.css";
import "./AssignKits.css";

const AssignKits = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [winningGift, setWinningGift] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [empRes, pollRes] = await Promise.all([
        getEmployees(),
        getLatestPollResult()
      ]);
      setEmployees(empRes.data);
      setWinningGift(pollRes.data.winner);
    } catch (err) {
      console.error("Initialization error:", err);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === employees.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(employees.map(emp => emp.id));
    }
  };

  const toggleAssign = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((empId) => empId !== id)
        : [...prev, id]
    );
  };

  const handleAssign = async () => {
    if (!winningGift) return alert("No winning gift to assign.");
    if (selectedIds.length === 0) return alert("Select at least one employee.");

    try {
      setLoading(true);
      // Processing in parallel for better performance
      await Promise.all(
        selectedIds.map(empId => 
          assignGift({ employeeId: empId, giftName: winningGift })
        )
      );
      alert(`Successfully assigned ${winningGift} to ${selectedIds.length} employees!`);
      setSelectedIds([]);
      navigate("/hr");
    } catch (error) {
      console.error("Assign error:", error);
      alert("Error assigning gifts.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="HR" />

        <div className="dashboard-content">
          <div className="assign-header">
            <button className="back-link" onClick={() => navigate("/hr")}>← Back</button>
            <h2>Assign Gift Kits</h2>
            <p>Select employees to receive the current winning reward.</p>
          </div>

          <div className="assign-layout">
            <div className="table-container">
              <div className="table-actions">
                <span>{selectedIds.length} employees selected</span>
                <button className="text-btn" onClick={toggleSelectAll}>
                  {selectedIds.length === employees.length ? "Deselect All" : "Select All"}
                </button>
              </div>

              <table className="employee-table">
                <thead>
                  <tr>
                    <th width="50">Select</th>
                    <th>Employee Name</th>
                    <th>Email Address</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp) => (
                    <tr 
                      key={emp.id} 
                      className={selectedIds.includes(emp.id) ? "row-selected" : ""}
                      onClick={() => toggleAssign(emp.id)}
                    >
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(emp.id)}
                          readOnly
                        />
                      </td>
                      <td><strong>{emp.name}</strong></td>
                      <td>{emp.email || "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="confirmation-sidebar">
              <div className="reward-preview">
                <span className="label">Reward to Distribute</span>
                <h3>{winningGift || "Calculating..."}</h3>
                <div className="reward-icon">🎁</div>
              </div>

              <button 
                className="confirm-assign-btn" 
                onClick={handleAssign} 
                disabled={loading || !winningGift}
              >
                {loading ? "Processing..." : `Confirm Distribution`}
              </button>
              <p className="disclaimer">This will create gift orders for all selected employees.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignKits;