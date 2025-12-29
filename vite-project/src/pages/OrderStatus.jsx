import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";

const OrderStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, updateQuantity } = useContext(OrderContext);

  const order = orders.find((o) => o.id === Number(id));

  if (!order) {
    return <h2>Order not found!</h2>;
  }

  return (
    <div className="card">
      <h1>Order Status</h1>
      <p><b>Food:</b> {order.product}</p>
      <p><b>Quantity:</b> {order.quantity}</p>
      <p><b>Amount:</b> ${order.amount?.toFixed(2)}</p>
      <p><b>Status:</b> {order.status === "placed" ? "Order Placed" : "Order Pending"}</p>

      <div style={{marginTop:10}}>
        <button onClick={() => updateQuantity(order.id, 1)}>+</button>
        <button onClick={() => updateQuantity(order.id, -1)}>-</button>
      </div>

      <br />
      <button onClick={() => navigate(`/orders/${order.id}`)}>
        Back to Order
      </button>
    </div>
  );
};

export default OrderStatus;
