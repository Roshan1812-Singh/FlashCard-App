import React from "react";
import logo from "./logo.jpg";
import './Header.css'
import { useNavigate } from "react-router-dom";


const Header = () => {

  const navigate = useNavigate('');

  const handleCLick = () => {
    navigate('/signin')
  }

  return (
    <div className="header-container">
      <div className="head">
        <div className="logo">
          <img src={logo} alt="" />
          <h3>FlashDesk</h3>
        </div>
        <div className="nav">
          <ul>
            <li>Home</li>
            <li>Documentation</li>
            <li>Features</li>
            <li>About</li>
          </ul>
        </div>
        <div className="btn1">
          <button onClick={handleCLick}>Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
