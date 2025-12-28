import React from "react";

function AccountSettings() {
  return (
    <div className="screen-container">
      <div className="content-block">

        <h3 className="title-sm">Account Settings</h3>

        <div className="profile-card">

          <div className="profile-wrapper">
            <img
              src="Images/image2.jpg"
              alt="profile"
              className="profile"
            />

            <div className="camera-badge">
              📷
            </div>
          </div>

          <div className="profile-info">
            <h4 className="profile-name">Marry Doe</h4>
            <p className="profile-email">Marry@gmail.com</p>
          </div>
        </div>

        <p className="profile-desc">
          Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy
          eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
        </p>
        

        <div className="divider" />
      </div>
    </div>
  );
}


export default AccountSettings;