import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  const quotes = [
    "Good food is the foundation of genuine happiness.",
    "Food is symbolic of love when words are inadequate.",
    "People who love to eat are always the best people.",
  ];
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  return (
    <footer className="footer-box">
      <div className="footer-content">
        <p className="quote">“{q}”</p>
        <p className="small">© Online Food — Enjoy responsibly</p>
      </div>
    </footer>
  );
};

export default Footer;
