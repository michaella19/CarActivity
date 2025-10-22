import React, { useState } from "react";

const CarCard = ({ car, addOrder }) => {
  const [showModal, setShowModal] = useState(false);
  const [actionType, setActionType] = useState(""); // Rent or Buy
  const [days, setDays] = useState("");
  const [total, setTotal] = useState(0);

  const handleRentClick = () => {
    setActionType("Rent");
    setShowModal(true);
  };

  const handleBuyClick = () => {
    setActionType("Buy");
    setShowModal(true);
  };

  const handleConfirm = () => {
    if (actionType === "Rent") {
      if (days > 0) {
        const computedTotal = days * car.price;
        setTotal(computedTotal);
        addOrder({ ...car, total: computedTotal, action: "Rent", days });
        alert(`You rented ${car.name} for ${days} days. Total: ₱${computedTotal}`);
        setShowModal(false);
      } else {
        alert("Please enter a valid number of days.");
      }
    } else {
      addOrder({ ...car, total: car.buyPrice, action: "Buy" });
      alert(`You bought ${car.name} for ₱${car.buyPrice.toLocaleString()}`);
      setShowModal(false);
    }
  };

  return (
    <div className="car-card">
      <img src={car.image} alt={car.name} className="car-image" />
      <h3>{car.name}</h3>
      <p>{car.description}</p>
      <p className="price">₱{car.price.toLocaleString()} / day</p>
      <p className="buy-price">Buy for ₱{car.buyPrice.toLocaleString()}</p>
      <div className="btn-group">
        <button className="rent-btn" onClick={handleRentClick}>
          Rent
        </button>
        <button className="buy-btn" onClick={handleBuyClick}>
          Buy
        </button>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{actionType} {car.name}</h2>
            {actionType === "Rent" ? (
              <>
                <p>How many days will you rent?</p>
                <input
                  type="number"
                  min="1"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  placeholder="Enter days"
                />
              </>
            ) : (
              <p>Confirm purchase for ₱{car.buyPrice.toLocaleString()}?</p>
            )}

            <div className="modal-actions">
              <button className="confirm-btn" onClick={handleConfirm}>Confirm</button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarCard;
