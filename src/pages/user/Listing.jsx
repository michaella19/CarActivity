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
    image: "/car1.svg",
  },
  {
    id: 2,
    name: "BMW i8",
    type: "Sports",
    buyPrice: 4800000,
    rentPrice: 8000,
    image: "/car2.svg",
  },
  {
    id: 3,
    name: "Toyota Fortuner",
    type: "SUV",
    buyPrice: 2200000,
    rentPrice: 5000,
    image: "/car3.svg",
  },
  {
    id: 4,
    name: "Ford Mustang",
    type: "Sports",
    buyPrice: 5500000,
    rentPrice: 9000,
    image: "/car4.svg",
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
