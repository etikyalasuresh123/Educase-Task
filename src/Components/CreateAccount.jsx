import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  
  const navigate = useNavigate()

  return (
    <div className="screen-container">
      <div className="content-block">

        <h2 className="title">
          Create your
          <br /> PopX account
        </h2>

        <form className="form">

          <label className="field">
            <span>Full Name <b>*</b></span>
            <input type="text" placeholder="Marry Doe" />
          </label>

          <label className="field">
            <span>Phone number <b>*</b></span>
            <input type="text" placeholder="Marry Doe" />
          </label>

          <label className="field">
            <span>Email address <b>*</b></span>
            <input type="email" placeholder="Marry Doe" />
          </label>

          <label className="field">
            <span>Password <b>*</b></span>
            <input type="password" placeholder="Marry Doe" />
          </label>

          <label className="field">
            <span>Company name</span>
            <input type="text" placeholder="Marry Doe" />
          </label>

          <div className="radio-block">
            <p>
              Are you an Agency? <b>*</b>
            </p>

            <div className="radio-row">
              <label className="radio-item">
                <input type="radio" name="agency" />
                <span>Yes</span>
              </label>

              <label className="radio-item">
                <input type="radio" name="agency" />
                <span>No</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn primary submit-btn" onClick={() => navigate("/accountsettings")}>
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}


export default CreateAccount;