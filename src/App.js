import React from "react";
import './App.css';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Components/Dashboard";
import Login from "./Components/Login";
import CreateAccount from "./Components/CreateAccount";
import AccountSettings from "./Components/AccountSettings";


function App() {
  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <div className="mobile-frame">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/createaccount" element={<CreateAccount />} />
            <Route path="/accountsettings" element={<AccountSettings />} />
            
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
