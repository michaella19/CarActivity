import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/ui/Navbar";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  const handleRemove = (index) => {
    const updatedOrders = orders.filter((_, i) => i !== index);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  };

  return (
    <div className="page">
      <Navbar />
      <h1 className="order-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You don’t have any orders yet.</p>
          <button onClick={() => navigate("/listing")} className="btn-primary">
            Go to Listing
          </button>
        </div>
      ) : (
        <table className="order-table">
          <thead>
            <tr>
              <th>Car Name</th>
              <th>Price</th>
              <th>Type</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr key={i}>
                <td>{order.name}</td>
                <td>{order.price}</td>
                <td>{order.type}</td>
                <td>{order.date}</td>
                <td>
                  <button
                    onClick={() => navigate("/listing")}
                    className="btn-small green"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleRemove(i)}
                    className="btn-small red"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Order;
