import React from "react";
import "../styles/main.css";

export default function AboutUs() {
  return (
    <section className="aboutSection">
      <div className="aboutText">
        <h2>About Us</h2>
        <p>
          Welcome to <b>Logiclead</b>, your trusted platform for FASTag recharge. We make it easy for vehicle owners to recharge their FASTag quickly and securely from anywhere.
        </p>
        <p>
          Our goal is to save your time at toll plazas by providing a smooth recharge experience with multiple payment options. With reliable service, exciting offers, and dedicated support, we are here to make your travel easier and more convenient.
        </p>
      </div>
      <img src="/assets/fastag_card.png" alt="FASTag Card" className="aboutImg" />
    </section>
  );
}
