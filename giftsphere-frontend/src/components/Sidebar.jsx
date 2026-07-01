import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ role }) => {
  const location = useLocation();

  // Mapping roles to their specific base dashboard paths
  const roleBasePaths = {
    ORGANIZATION: "/org",
    HR: "/hr",
    EMPLOYEE: "/employee",
  };

  // Determine the correct dashboard path based on the role
  const dashboardPath = roleBasePaths[role] || `/${role?.toLowerCase()}`;

  // Helper to check if a link is active
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        {/* Displays "Admin Panel" for ORGANIZATION role */}
        <h3>{role === "ORGANIZATION" ? "Admin" : role} Panel</h3>
      </div>

      <nav className="sidebar-nav">
        {/* Updated Dashboard Link to use the correct base path */}
        <Link 
          to={dashboardPath} 
          className={`nav-item ${isActive(dashboardPath) ? "active" : ""}`}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Dashboard</span>
        </Link>

        {/* ================= HR ================= */}
        {role === "HR" && (
          <>
            <Link to="/hr/create-poll" className={`nav-item ${isActive("/hr/create-poll") ? "active" : ""}`}>
              <span className="nav-icon">🗳️</span>
              <span className="nav-label">Create Gift Poll</span>
            </Link>
            <Link to="/hr/poll-results" className={`nav-item ${isActive("/hr/poll-results") ? "active" : ""}`}>
              <span className="nav-icon">📊</span>
              <span className="nav-label">View Poll Results</span>
            </Link>
            <Link to="/hr/assign-kits" className={`nav-item ${isActive("/hr/assign-kits") ? "active" : ""}`}>
              <span className="nav-icon">🎁</span>
              <span className="nav-label">Assign Gift Kits</span>
            </Link>
            <Link to="/hr/manage-employees" className={`nav-item ${isActive("/hr/manage-employees") ? "active" : ""}`}>
              <span className="nav-icon">👥</span>
              <span className="nav-label">Manage Employees</span>
            </Link>
          </>
        )}

        {/* ================= EMPLOYEE ================= */}
        {role === "EMPLOYEE" && (
          <>
            <Link to="/employee/vote" className={`nav-item ${isActive("/employee/vote") ? "active" : ""}`}>
              <span className="nav-icon">🗳️</span>
              <span className="nav-label">Vote in Gift Poll</span>
            </Link>
            <Link to="/employee/orders" className={`nav-item ${isActive("/employee/orders") ? "active" : ""}`}>
              <span className="nav-icon">📦</span>
              <span className="nav-label">My Orders</span>
            </Link>
          </>
        )}

        {/* ================= ORGANIZATION (ADMIN) ================= */}
        {role === "ORGANIZATION" && (
          <>
            <Link to="/org/manage-hr" className={`nav-item ${isActive("/org/manage-hr") ? "active" : ""}`}>
              <span className="nav-icon">🏢</span>
              <span className="nav-label">Manage HR</span>
            </Link>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;