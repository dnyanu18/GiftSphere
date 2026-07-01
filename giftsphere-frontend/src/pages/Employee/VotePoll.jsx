import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { getActivePoll, votePoll } from "../../api/pollApi";
import "./VotePoll.css";

const VotePoll = () => {
  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Get user from localStorage to access userId
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchPoll();
  }, []);

  const fetchPoll = async () => {
    try {
      const res = await getActivePoll();
      setPoll(res.data);
    } catch (error) {
      console.error("No active poll", error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async () => {
    if (!selectedOption) {
      alert("Please select your preferred gift");
      return;
    }

    // ✅ Ensure userId is available before voting
    if (!user || !user.id) {
      alert("User session not found. Please login again.");
      return;
    }

    try {
      // ✅ Pass userId to the votePoll API to prevent duplicate votes
      await votePoll(poll.id, selectedOption, user.id);
      alert("Your vote has been recorded! Thank you.");
      navigate("/employee"); 
    } catch (error) {
      // ✅ Handle the "You have already voted" error from backend
      alert(error.response?.data?.message || "Failed to submit vote. You might have already voted.");
    }
  };

  if (loading) return <div className="loading-container">Loading active poll...</div>;

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-container">
        <Sidebar role="EMPLOYEE" />

        <div className="dashboard-content">
          <div className="vote-header">
            <button className="back-link" onClick={() => navigate("/employee")}>← Back to Dashboard</button>
            <h2>Choose Your Reward</h2>
            <p>Select the gift you would like to receive for this occasion.</p>
          </div>

          {!poll ? (
            <div className="empty-state-card">
              <span className="empty-icon">🗳️</span>
              <h3>No Active Polls</h3>
              <p>There are currently no open polls for voting. Please check back later!</p>
            </div>
          ) : (
            <div className="vote-main-container">
              <div className="vote-card">
                <div className="poll-title-area">
                  <span className="poll-badge">Active Poll</span>
                  <h3>{poll.title}</h3>
                </div>

                <div className="options-grid">
                  {poll.options.map((opt, index) => (
                    <label 
                      key={index} 
                      className={`vote-option-card ${selectedOption === opt ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        name="gift"
                        value={opt}
                        checked={selectedOption === opt}
                        onChange={() => setSelectedOption(opt)}
                      />
                      <div className="option-content">
                        <span className="radio-custom"></span>
                        <span className="option-text">{opt}</span>
                      </div>
                    </label>
                  ))}
                </div>

                <button 
                  className={`submit-vote-btn ${!selectedOption ? "disabled" : ""}`} 
                  onClick={handleVote}
                  disabled={!selectedOption}
                >
                  Submit My Vote
                </button>
              </div>
              
              <div className="vote-info-side">
                <h4>Why Vote?</h4>
                <p>GiftSphere allows organizations to provide rewards that employees actually want. Your vote helps HR choose the most popular gift!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VotePoll;