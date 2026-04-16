// src/Dashboard.jsx
import React from "react";
import OrderForm from "./OrderForm.jsx";

// Groom and Bride card images (put images in public/cards folder)
const groomCards = [
  "/cards/card1.jpg",
  "/cards/card2.jpg",
  "/cards/card3.jpg"
];

const brideCards = [
  "/cards/card4.jpg",
  "/cards/card5.jpg",
  "/cards/card6.jpg"
];

function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Wedding Dashboard</h1>

      {/* Groom / Bride Sections */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        {/* Groom Side */}
        <div style={{ width: "48%" }}>
          <h2>Groom Side</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {groomCards.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Groom Card ${index + 1}`}
                style={{ width: "120px", height: "160px", objectFit: "cover", borderRadius: "5px", border: "1px solid #ccc" }}
              />
            ))}
          </div>
        </div>

        {/* Bride Side */}
        <div style={{ width: "48%" }}>
          <h2>Bride Side</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {brideCards.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Bride Card ${index + 1}`}
                style={{ width: "120px", height: "160px", objectFit: "cover", borderRadius: "5px", border: "1px solid #ccc" }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Order Form Section */}
      <OrderForm />
    </div>
  );
}

export default Dashboard;