import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./Dashboard.css";

const HRDashboard = () => {
  const navigate = useNavigate();

  const actions = [
    { title: "Manage Employees", desc: "Add, remove, or update staff details.", path: "/hr/manage-employees", icon: "👤+" },
    { title: "View Poll Results", desc: "Check winning gifts and vote counts.", path: "/hr/poll-results", icon: "📊" },
    { title: "Assign Gift Kits", desc: "Send gifts based on the winning vote.", path: "/hr/assign-kits", icon: "🎁" },
    { title: "Create New Poll", desc: "Crate the New Gift Poll For The Employees.", path: "/hr/create-poll" , icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    )}
  ];

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="HR" />

        <div className="dashboard-content">
          <div className="dashboard-header">
            <div className="header-info">
              <h2>HR Management Dashboard</h2><br/>
              <p>Welcome back! Select a module below to manage your gifting activities.</p>
            </div>
            <button className="primary-btn create-poll-btn" onClick={() => navigate("/hr/create-poll")}>
              <span className="plus-icon">+</span> Create New Gift Poll
            </button>
          </div>

          <div className="quick-actions-section">
            <div className="section-title">
              <h3>Management Modules</h3><br/>
            
              <p>Everything you need to manage the GiftSphere lifecycle</p>
            </div>

            <div className="action-grid">
              {actions.map((action, index) => (
                <div key={index} className="action-card" onClick={() => navigate(action.path)}>
                  <div className="action-header">
                    <span className="action-icon">{action.icon}</span>
                    <h4>{action.title}</h4>
                  </div>
                  <p>{action.desc}</p>
                  <span className="action-arrow">→</span>
                </div>
              ))}
            </div>
          </div>

          {/* Simple Informational Section to replace the stats area */}
          <div className="workflow-info">
            <h4>How it works</h4>
            <div className="workflow-steps">
              <div className="step"><span>1</span> Create Poll</div>
              <div className="step"><span>2</span> Employees Vote</div>
              <div className="step"><span>3</span> Assign Winning Gift</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;