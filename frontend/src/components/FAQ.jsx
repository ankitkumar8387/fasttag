import React, { useState } from "react";
import "../styles/main.css";

const faqData = [
  {
    q: "What is FASTag?",
    a:
      "FASTag is a prepaid tag fixed on your vehicle’s windscreen that enables automatic toll payment at toll plazas using RFID technology.",
  },
  {
    q: "How can I recharge my FASTag on Logiclead?",
    a:
      "Enter your vehicle number, select your provider, enter the amount, and proceed to payment.",
  },
  {
    q: "What payment methods are accepted?",
    a:
      "Credit/Debit Card, Net Banking, UPI, Wallets.",
  },
  {
    q: "Is there any minimum recharge amount?",
    a:
      "Minimum amount depends on provider; typically starts from ₹100.",
  },
  {
    q: "How long does it take for the recharge to reflect?",
    a:
      "Usually instant, but may take up to 10 minutes depending on provider.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="faqSection">
      <h2>Frequently Asked Questions</h2>
      {faqData.map((item, idx) => (
        <div key={idx} className="faqItem">
          <div
            className={`faqQ ${openIdx === idx ? "openFAQ" : ""}`}
            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
          >
            {item.q}
            <span style={{ float: "right" }}>{openIdx === idx ? "×" : "+"}</span>
          </div>
          {openIdx === idx && <div className="faqA">{item.a}</div>}
        </div>
      ))}
    </section>
  );
}
