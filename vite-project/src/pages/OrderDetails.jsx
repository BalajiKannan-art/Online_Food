import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";
import "../styles/Card.css";

const OrderDetails = () => {
  const { id } = useParams();
  const { orders } = useContext(OrderContext);

  const order = orders.find((o) => o.id === Number(id));

  if (!order) return <h3>Order Not Found</h3>;

  return (
    <div className="card">
      <h2>Order Details</h2>
      <p><b>Food:</b> {order.product}</p>
      <p><b>Price:</b> ${order.price?.toFixed(2)}</p>
      <p><b>Quantity:</b> {order.quantity}</p>
      <p><b>Amount:</b> ${order.amount?.toFixed(2)}</p>
      <p><b>Status:</b> {order.status === "placed" ? "Order Placed" : "Order Pending"}</p>
    </div>
  );
};

export default OrderDetails;
