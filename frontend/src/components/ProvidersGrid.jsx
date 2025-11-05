import React from "react";
import "../styles/main.css";

const providers = [
  { name: "Indian Highways", img: "/assets/providers/IHMLC.png" },
  { name: "IndusInd Bank", img: "/assets/providers/IndusInd.png" },
  { name: "Bank of Baroda", img: "/assets/providers/Baroda.png" },
  { name: "Axis Bank", img: "/assets/providers/Axis.png" },
  { name: "IDFC FIRST Bank", img: "/assets/providers/IDFC.png" },
  { name: "HDFC Bank", img: "/assets/providers/HDFC.png" },
  { name: "Kotak Mahindra", img: "/assets/providers/Kotak.png" },
  // ... and so forth for all providers
];

export default function ProvidersGrid() {
  return (
    <div>
      <h2 className="providersHeader">FASTag Provider</h2>
      <div className="providersGrid">
        {providers.map((prov, idx) => (
          <div key={idx} className="providerCard">
            <img src={prov.img} alt={prov.name} className="providerImg" />
            <div>{prov.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
