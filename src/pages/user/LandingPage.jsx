import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/ui/Navbar";

const LandingPage = () => {
  return (
    <div className="page">
      <Navbar />
      <div className="hero">
        <h1>Find Your Perfect Car Today</h1>
        <p>Rent or buy premium vehicles with confidence. Browse our collection and get on the road.</p>
        <Link to="/listing" className="btn-primary">
          Explore Cars
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
