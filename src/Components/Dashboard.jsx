import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="main-container">
      <div className="content-block">
        <h2 className="title">Welcome to PopX</h2>

        <p className="subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="button-group">
          <button className="btn primary" onClick={() => navigate("/createaccount")}>
            Create Account
          </button>

          <button
            className="btn secondary"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
