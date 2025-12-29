import React, { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { Link } from "react-router-dom";
import "../styles/Table.css";

const OrderList = () => {
  const { orders, payOrder, cancelOrder } = useContext(OrderContext);
  const currentRaw = localStorage.getItem("user");
  const current = currentRaw ? JSON.parse(currentRaw) : null;

  return (
    <div className="card1">
      <h2>Order List</h2>
      <Link className="btn" to="/add">Place Order</Link>

      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Food</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Amount</th>
            <th>Customer ID</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, index) => (
            <tr key={o.id}>
              <td style={{fontSize:12,color:'#444'}}>{o.id}</td>
              <td>
                <Link to={`/orders/${o.id}`}>{o.product}</Link>
              </td>
              <td>${o.price?.toFixed(2)}</td>
              <td>{o.quantity}</td>
              <td>${o.amount?.toFixed(2)}</td>
              <td>{o.userId || '—'}</td>
              <td>{o.status === "placed" ? "Order Placed" : o.status === 'cancelled' ? 'Cancelled' : "Order Pending"}</td>
              <td>
                {o.status !== "placed" && o.status !== 'cancelled' ? (
                  <button
                    className="btn"
                    onClick={() => {
                      payOrder(o.id);
                      alert("Payment successful");
                    }}
                  >
                    Pay Now
                  </button>
                ) : (
                  <span>{o.status === 'cancelled' ? 'Cancelled' : 'Paid'}</span>
                )}


              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderList;
