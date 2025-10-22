import React, { useState } from "react";
import Navbar from "../../components/ui/Navbar";
import Card from "../../components/ui/Card";

const cars = [
  {
    id: 1,
    name: "Honda Civic",
    type: "Sedan",
    buyPrice: 1200000,
    rentPrice: 3000,
    image: "https://images.unsplash.com/photo-1610768207795-72169abdf0d4?w=1000&q=80",
  },
  {
    id: 2,
    name: "BMW i8",
    type: "Sports",
    buyPrice: 4800000,
    rentPrice: 8000,
    image: "https://images.unsplash.com/photo-1667551181687-e3eb9babf037?w=1000&q=80",
  },
  {
    id: 3,
    name: "Toyota Fortuner",
    type: "SUV",
    buyPrice: 2200000,
    rentPrice: 5000,
    image: "https://images.unsplash.com/photo-1670054953044-2605dbd0d747?w=1000&q=80",
  },
  {
    id: 4,
    name: "Ford Mustang",
    type: "Sports",
    buyPrice: 5500000,
    rentPrice: 9000,
    image: "https://images.unsplash.com/photo-1690235709293-6de0ba349eab?w=1000&q=80",
  },
];

const Listing = () => {
  const [type, setType] = useState("buy");

  const handleOrder = (car) => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const price =
      type === "buy"
        ? `₱${car.buyPrice.toLocaleString()}`
        : `₱${car.rentPrice.toLocaleString()} / day`;

    const newOrder = {
      ...car,
      type,
      price, 
      date: new Date().toLocaleString(),
    };

    localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));
    alert(`${car.name} added to your orders for ${type === "buy" ? "purchase" : "rental"}`);
  };

  return (
    <div className="page">
      <Navbar />
      <div className="listing-header">
        <h2>Available Cars</h2>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="buy">Buy</option>
          <option value="rent">Rent</option>
        </select>
      </div>
      <div className="card-grid">
        {cars.map((car) => (
          <Card
            key={car.id}
            car={{
              ...car,
              price:
                type === "buy"
                  ? `₱${car.buyPrice.toLocaleString()}`
                  : `₱${car.rentPrice.toLocaleString()} / day`,
            }}
            onAction={handleOrder}
          />
        ))}
      </div>
    </div>
  );
};

export default Listing;
