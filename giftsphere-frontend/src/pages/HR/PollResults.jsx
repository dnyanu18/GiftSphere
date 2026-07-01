import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { getLatestPollResult } from "../../api/giftApi";
import "./Dashboard.css";
import "./PollResults.css";

const PollResults = () => {
  const [title, setTitle] = useState("");
  const [votes, setVotes] = useState({});
  const [winner, setWinner] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const res = await getLatestPollResult();
      setTitle(res.data.title);
      setVotes(res.data.votes || {});
      setWinner(res.data.winner || "");
    } catch (error) {
      console.error("Failed to load poll results", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper to calculate total votes for percentage
  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="HR" />

        <div className="dashboard-content">
          <div className="results-header">
            <button className="back-link" onClick={() => navigate("/hr")}>
              ← Back to Dashboard
            </button>
            <h2>Gift Poll Results</h2>
            <p>Real-time employee voting data for current active poll.</p>
          </div>

          {loading ? (
            <div className="loading-state">Analyzing poll data...</div>
          ) : title ? (
            <div className="results-main-card">
              <div className="poll-info">
                <h3>{title}</h3>
                <span className="total-badge">{totalVotes} Total Votes</span>
              </div>

              <div className="votes-visualization">
                {Object.entries(votes).map(([option, count]) => {
                  const percentage = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                  const isWinner = option === winner;

                  return (
                    <div key={option} className={`vote-item ${isWinner ? "is-winner" : ""}`}>
                      <div className="vote-label">
                        <span className="option-name">{option} {isWinner && "🏆"}</span>
                        <span className="vote-count">{count} votes ({percentage}%)</span>
                      </div>
                      <div className="progress-bar-bg">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {winner && (
                <div className="celebration-banner">
                  <div className="winner-icon">🎖️</div>
                  <div className="winner-text">
                    <p>Current Leading Choice</p>
                    <h4>{winner}</h4>
                  </div>
                  <button className="assign-btn" onClick={() => navigate("/hr/assign-kits")}>
                    Process This Gift
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="empty-results">
              <p>No active poll results found. Create a poll to start collecting votes.</p>
              <button className="primary-btn" onClick={() => navigate("/hr/create-poll")}>
                Create Poll Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PollResults;