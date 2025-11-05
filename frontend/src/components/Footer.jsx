import React from "react";
import "../styles/main.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="logo">Logiclead</div>
        <div className="emailstyle">
          <b>Reach Us</b>
          <div>
            <span>✉ ops@logiclead.in</span><br />
            <span>✉ tech@logiclead.in</span><br />
            <span>
              📍 Office No 15, Ground Floor, D-29, Sector 3, Noida, Gautam Buddha Nagar Uttar Pradesh, 201301.
            </span>
          </div>
        </div>
      </div>
      <div className="footNote">
        © 2025 Logiclead. All rights reserved |
        <span> Terms & Conditions </span>
        <span> Privacy Policy </span>
      </div>
    </footer>
  );
}
