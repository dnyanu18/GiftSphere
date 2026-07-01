import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { createPoll } from "../../api/pollApi";
import "./Dashboard.css";
import "./CreatePoll.css";

const CreatePoll = () => {
  const [title, setTitle] = useState("");
  const [options, setOptions] = useState(["", "", ""]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      const updated = options.filter((_, i) => i !== index);
      setOptions(updated);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("Poll title is required");
      return;
    }
    if (options.some(opt => !opt.trim())) {
      alert("All gift options must be filled out");
      return;
    }

    const pollData = {
      title: title.trim(),
      options: options.map(opt => opt.trim())
    };

    try {
      setLoading(true);
      await createPoll(pollData);
      alert("Gift Poll Created Successfully!");
      navigate("/hr"); // Redirect back to dashboard
    } catch (err) {
      console.error("Create poll error:", err.response?.data || err.message);
      alert("Failed to create poll. Please try again.");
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
          <div className="create-poll-header">
            <button className="back-btn" onClick={() => navigate("/hr")}>← Back to Dashboard</button>
            <h2>Create New Gift Poll</h2>
            <p>Define a title and list the gift options for employee voting.</p>
          </div>

          <div className="poll-form-container">
            <form onSubmit={handleSubmit} className="poll-card">
              <div className="form-group">
                <label>Poll Title / Occasion</label>
                <input
                  type="text"
                  placeholder="e.g., Annual Rewards 2026 or Diwali Gift Selection"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="main-input"
                />
              </div>

              <div className="form-group">
                <label>Gift Options</label>
                <div className="options-list">
                  {options.map((opt, index) => (
                    <div key={index} className="option-input-wrapper">
                      <input
                        type="text"
                        placeholder={`Gift Option ${index + 1}`}
                        value={opt}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                      />
                      {options.length > 2 && (
                        <button 
                          type="button" 
                          className="remove-opt-btn" 
                          onClick={() => removeOption(index)}
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button type="button" className="add-opt-btn" onClick={addOption}>
                  + Add Another Option
                </button>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-poll-btn" disabled={loading}>
                  {loading ? "Publishing Poll..." : "Publish Poll to Employees"}
                </button>
              </div>
            </form>

            <div className="poll-tips">
              <h4>💡 HR Tips</h4>
              <ul>
                <li>Keep titles clear and descriptive.</li>
                <li>Ensure you have at least 2 distinct gift options.</li>
                <li>Once published, employees will be notified to vote.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePoll;