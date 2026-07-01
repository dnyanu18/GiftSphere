import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { getMyOrders } from "../../api/giftApi";
import "../HR/Dashboard.css";
import "./TrackOrders.css";

const TrackOrders = () => {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.id) return;

    const fetchOrders = async () => {
      try {
        const res = await getMyOrders(user.id);
        setOrders(res.data);
      } catch (error) {
        console.error("Fetch orders error:", error);
      }
    };

    fetchOrders();
  }, [user?.id]);

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="EMPLOYEE" />

        <div className="dashboard-content">
          <div className="orders-header">
            <button className="back-link" onClick={() => navigate("/employee")}>← Back to Dashboard</button>
            <h2>My Gift Rewards</h2>
            <p>Track the progress of your assigned corporate gifts and rewards.</p>
          </div>

          {orders.length === 0 ? (
            <div className="empty-orders-card">
              <span className="empty-icon">🎁</span>
              <h3>No Rewards Yet</h3>
              <p>Once HR assigns a gift based on poll results, it will appear here.</p>
            </div>
          ) : (
            <div className="orders-container">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Gift Reward</th>
                    
                    <th>Status</th>
                    
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="gift-name-cell">
                        <span className="gift-box-icon">🎁</span>
                        {order.giftName}
                      </td>
                       
                      <td>
                        <span className={`status-badge ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                    
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackOrders;