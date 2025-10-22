import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">CarRent</h1>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/listing">Cars</Link>
        <Link to="/order">Orders</Link>
      </div>
    </nav>
  );
};

export default Navbar;
