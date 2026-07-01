import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "../HR/Dashboard.css"; // Reusing your professional dashboard layout

const EmployeeDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="EMPLOYEE" />
        
        <div className="dashboard-content">
          <div className="dashboard-header">
            <div className="header-info">
              <h2>Employee Dashboard</h2>
              <p>Welcome back! Participate in gift polls and keep track of your rewards.</p>
            </div>
          </div>

          <div className="quick-actions-section">
            <div className="section-title">
              <h3>My Activities</h3>
              <p>Quick access to voting and order tracking</p>
            </div>

            <div className="action-grid">
              {/* Vote Card */}
              <div className="action-card" onClick={() => navigate("/employee/vote")}>
                <div className="action-header">
                  <span className="action-icon">🗳️</span>
                  <h4>Vote in Gift Poll</h4>
                </div>
                <p>Have your say! Choose the gift you want for the upcoming occasion.</p>
                <span className="action-arrow">→</span>
              </div>

              {/* Orders Card */}
              <div className="action-card" onClick={() => navigate("/employee/orders")}>
                <div className="action-header">
                  <span className="action-icon">📦</span>
                  <h4>My Orders</h4>
                </div>
                <p>Check the status and delivery updates of your assigned gift kits.</p>
                <span className="action-arrow">→</span>
              </div>
            </div>
          </div>

          {/* Simple Info Section */}
          <div className="workflow-info">
            <h4>How it works</h4>
            <div className="workflow-steps">
              <div className="step"><span>1</span> Cast your vote in the active poll.</div>
              <div className="step"><span>2</span> Wait for the HR team to assign the winning gift.</div>
              <div className="step"><span>3</span> Track your gift delivery here!</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;