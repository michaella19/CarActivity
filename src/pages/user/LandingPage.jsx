import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/ui/Navbar";

const LandingPage = () => {
  return (
    <div className="page">
      <Navbar />
      <div className="hero">
        <h1>Choose your ride and hit the road 🚗💨</h1>
        <p>Rent or buy cars easily with a few clicks.</p>
        <Link to="/listing" className="btn-primary">
          Explore Cars
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
