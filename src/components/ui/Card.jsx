import React from "react";
import PrimaryButton from "./PrimaryButton";

const Card = ({ car, onAction }) => {
  return (
    <div className="card">
      <img src={car.image} alt={car.name} className="card-img" />
      <div className="card-body">
        <h3>{car.name}</h3>
        <p className="type">{car.type}</p>
        <p className="price">{car.displayPrice}</p>
        <PrimaryButton label="Order Now" onClick={() => onAction(car)} />
      </div>
    </div>
  );
};

export default Card;
