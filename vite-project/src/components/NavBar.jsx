import React from "react";
import { Link } from "react-router-dom";
import "../styles/NavBar.css";

const NavBar = () => {
  return (
    <header className="nav-box">
      <div className="nav-container">
        <div className="brand">Subbu'S Restarent🍽️</div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/add">Add Order</Link>
          <Link to="/inventory">Inventory</Link>
          <Link to="/return">Cancel</Link>
          <Link to="/customers">Customers</Link>
          <Link to="/register">Register</Link>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
