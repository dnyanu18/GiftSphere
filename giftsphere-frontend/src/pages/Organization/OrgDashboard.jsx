import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./OrgDashboard.css";

const OrgDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="ORGANIZATION" />
        
        <div className="dashboard-content">
          <div className="dashboard-header">
            <div className="header-info">
              <h2>Admin Dashboard</h2>
              <p>Global oversight of HR activities, staff management, and corporate reports.</p>
            </div>
            {/* Make the top button clickable as well */}
            <button 
              className="primary-btn add-hr-btn" 
              onClick={() => navigate("/org/manage-hr")}
            >
               + Add New HR
            </button>
          </div>

          <div className="admin-management-section">
            <div className="section-title">
              
            </div>

            <div className="admin-action-grid">
              {/* Clickable Manage HR Card */}
              <div className="admin-card" onClick={() => navigate("/org/manage-hr")}>
                <div className="admin-card-header">
                  <span className="admin-icon">🏢</span>
                  <h4>Manage HR Team</h4>
                </div>
                <p>Add, remove, or monitor performance of HR managers.</p>
                <span className="action-arrow">→</span>
              </div>

              {/* NonClickable Corporate Reports Card */}
              <div className="admin-card" >
                <div className="admin-card-header">
                  <span className="admin-icon">📑</span>
                  <h4>Corporate Reports</h4>
                </div>
                <p>View high-level summaries of all gifting activities.</p>
                <span className="action-arrow">→</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgDashboard;