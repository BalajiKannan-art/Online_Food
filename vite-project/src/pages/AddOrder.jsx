import React, { useState, useContext, useEffect } from "react";
import { OrderContext } from "../context/OrderContext";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";

const AddOrder = () => {
  const { addOrder, prices } = useContext(OrderContext);
  const [product, setProduct] = useState("Pizza");
  const [quantity, setQuantity] = useState(1);
  const [customerId, setCustomerId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      // require registration before placing orders
      navigate("/register");
    } else {
      setCustomerId(JSON.parse(user).id);
    }
  }, [navigate]);

  const submitHandler = (e) => {
    e.preventDefault();

    // verify customer id exists in users list
    const usersRaw = localStorage.getItem("users");
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    const selected = users.find((u) => String(u.id) === String(customerId));
    if (!selected) {
      alert("Customer ID not found. Please register first.");
      navigate("/register");
      return;
    }

    addOrder(product, quantity, selected.id);
    alert("pay to place order!");
    navigate("/orders");
  };

  const price = prices[product] || 0;
  const amount = (price * Number(quantity)).toFixed(2);
  return (
    <div className="card">
      <h2>Place Order</h2>
      <form onSubmit={submitHandler} className="form">
        <label>Food</label>
        <select value={product} onChange={(e) => setProduct(e.target.value)}>
          {Object.keys(prices).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <label>Quantity</label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <label>Customer ID</label>
        <input
          type="text"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          placeholder="Enter your customer ID"
        />

        <p>
          <b>Price:</b> ${price} &nbsp; <b>Amount:</b> ${amount}
        </p>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default AddOrder;
