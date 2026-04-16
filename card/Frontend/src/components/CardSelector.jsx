import { useState } from "react";

function CardSelector({ selectedCard, setSelectedCard }) {

  const cards = [
    { id: 1, name: "Royal Purple Card", price: 25, image: "/cards/card1.jpg" },
    { id: 2, name: "Golden Classic Card", price: 18, image: "/cards/card2.jpg" },
    { id: 3, name: "Premium Ganesh Card", price: 20, image: "/cards/card3.jpg" },
    { id: 4, name: "White Designer Card", price: 23, image: "/cards/card4.jpg" }
  ];

  return (
    <div>
      <h3>Select Card</h3>

      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => setSelectedCard(card)}
            style={{
              border: selectedCard?.id === card.id ? "4px solid green" : "1px solid #ccc",
              padding: "10px",
              borderRadius: "10px",
              cursor: "pointer",
              textAlign: "center",
              width: "200px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={card.image}
              alt={card.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />

            <h4>{card.name}</h4>
            <p>Price: ₹{card.price} / piece</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardSelector;