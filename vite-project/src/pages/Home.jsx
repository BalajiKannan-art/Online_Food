import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";
import Image from "../assets/a.webp"
import j from "../assets/j.jpg";

const Home = () => {
  return (
    <div className="home-hero">
      <div className="overlay">
        <div className="hero-image-left">
          <img src={Image} alt="Delicious food" />
          
          
       
        

        </div>

        <div className="hero-content">
          <h1>Welcome to Online Food</h1>
          <p className="lead">Order your favorite meals and get them delivered fast.</p>
          <div className="home-boxes">
            <Link to="/orders" className="home-box">Orders</Link>
            <Link to="/add" className="home-box">Place Order</Link>
            <Link to="/inventory" className="home-box">Inventory</Link>
            <Link to="/return" className="home-box">Return</Link>
          </div>

          </div>

        <div className="hero-image-right">
          <img src={j} alt="Delicious food right" />
        </div>
      </div>
    </div>
  );
};

export default Home;
