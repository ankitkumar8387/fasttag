import React, { useState } from "react";
import "../styles/main.css";

export default function HeroForm() {
  const [vehicleNo, setVehicleNo] = useState("");

  return (
    <section className="heroSection">
      <div>
        <h1 className="heroTitle">FASTag Recharge Online at Logiclead</h1>
        <ul className="featuresList">
          <li>Multiple Payment Option</li>
          <li>Multiple Discounts & Offers for FASTag</li>
          <li>24×7 Customer Support</li>
        </ul>
      </div>
      <div className="formCard">
        <div className="formHeader">
          FASTag Recharge <span className="bharatConnect">Bharat Connect</span>
        </div>
        <input
          className="input"
          type="text"
          placeholder="Enter vehicle number"
          value={vehicleNo}
          onChange={(e) => setVehicleNo(e.target.value)}
        />
        <button className="button">Proceed</button>
        <div className="formFooter">
          ⚡ Get the best deals on FASTag Recharge
        </div>
      </div>
    </section>
  );
}
