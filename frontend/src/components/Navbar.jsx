import React from "react";
import "../styles/main.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Logiclead</div>
      <div className="navRight">
        <span className="wallet">Wallet</span>
        <span className="avatar">👤</span>
      </div>
    </nav>
  );
}
