import React, { useState } from "react";


function Login() {
  
 

  return (
    <div className="screen-container">
      <div className="content-block">

        <h2 className="title">
          SignIn to your
          <br /> PopX account
        </h2>
        <p>
          Lorem ipsum dolor sit amet,<br /> consectetur sadipscing elitr 
        </p>

        <form className="form">

          <label className="field">
            <span>Email Address <b>*</b></span>
            <input type="text" placeholder="Enter email address" />
          </label>

          <label className="field">
            <span>Password <b>*</b></span>
            <input type="text" placeholder="Enter password" />
          </label>

          

          

          <button type="submit" className="btn primary submit-btn" >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}


export default Login;