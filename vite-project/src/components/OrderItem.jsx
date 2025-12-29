import React from "react";
import { Link } from "react-router-dom";

const OrderItem = ({ order }) => {
  return (
    <li>
      <Link to={`/orders/${order.id}`}>
        {order.product} - Quantity: {order.quantity}
      </Link>
    </li>
  );
};

export default OrderItem;
