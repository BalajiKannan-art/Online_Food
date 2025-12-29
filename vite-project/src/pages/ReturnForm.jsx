import React, { useState, useContext, useEffect } from "react";
import { OrderContext } from "../context/OrderContext";
import "../styles/Form.css";
import { useNavigate, Link } from "react-router-dom";

const ReturnForm = () => {
  const { cancelOrder, orders } = useContext(OrderContext);
  const [orderId, setOrderId] = useState("");
  const [userOrders, setUserOrders] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userRaw = localStorage.getItem("user");
    if (!userRaw) {
      setUser(null);
      setUserOrders([]);
      setOrderId("");
      return;
    }
    const u = JSON.parse(userRaw);
    setUser(u);
    const mine = orders.filter((o) => String(o.userId) === String(u.id) && o.status !== 'cancelled');
    setUserOrders(mine);
    if (mine.length > 0) setOrderId(String(mine[0].id));
  }, [orders]);

  const [mode, setMode] = useState('mine'); // 'mine' | 'byCustomer' | 'manual'
  const [customerIdInput, setCustomerIdInput] = useState('');
  const [customerResults, setCustomerResults] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!user) {
      alert("You must register to cancel orders.");
      navigate("/register");
      return;
    }

    if (mode === 'mine') {
      // If user has selectable orders use that selection
      if (userOrders.length > 0) {
        const chosen = userOrders.find((o) => String(o.id) === String(orderId));
        if (!chosen) {
          alert("Selected order not found. Please pick from the list or enter a valid ID.");
          return;
        }
        const res = cancelOrder(chosen.id, user.id);
        if (res.ok) {
          alert("Order cancelled successfully");
          return;
        } else if (res.error === "unauthorized") {
          alert("You can only cancel your own orders");
          return;
        } else if (res.error === "already_cancelled") {
          alert("Order already cancelled");
          return;
        } else {
          alert("Unable to cancel order");
          return;
        }
      }

      // Fallback manual cancellation when user has no listed orders
      if (!orderId) {
        alert("Enter an Order ID to cancel or place an order first.");
        return;
      }

      const res2 = cancelOrder(Number(orderId), user.id);
      if (res2.ok) {
        alert("Order cancelled successfully");
      } else if (res2.error === "not_found") {
        alert("Order not found");
      } else if (res2.error === "unauthorized") {
        alert("You can only cancel your own orders");
      } else if (res2.error === "already_cancelled") {
        alert("Order already cancelled");
      } else {
        alert("Unable to cancel order");
      }
      return;
    }

    // By Customer ID mode: ensure the current user matches the entered customer id
    if (mode === 'byCustomer') {
      if (!customerIdInput) {
        alert('Enter a Customer ID to search');
        return;
      }
      if (String(user.id) !== String(customerIdInput)) {
        alert('You can only search/cancel orders for your own Customer ID.');
        return;
      }

      // list found orders (will be cancellable individually below)
      const found = orders.filter(o => String(o.userId) === String(customerIdInput) && o.status !== 'cancelled');
      if (found.length === 0) {
        alert('No active orders found for this Customer ID');
        setCustomerResults([]);
        return;
      }
      setCustomerResults(found);
      return;
    }

    // manual mode: try to cancel by provided orderId
    if (mode === 'manual') {
      if (!orderId) { alert('Enter an Order ID to cancel'); return; }
      if (!user) { alert('You must register'); navigate('/register'); return; }
      const res3 = cancelOrder(Number(orderId), user.id);
      if (res3.ok) { alert('Order cancelled successfully'); }
      else if (res3.error === 'not_found') { alert('Order not found'); }
      else if (res3.error === 'unauthorized') { alert('You can only cancel your own orders'); }
      else if (res3.error === 'already_cancelled') { alert('Order already cancelled'); }
      else { alert('Could not cancel order'); }
      return;
    }
  };

  const cancelItem = (orderIdToCancel) => {
    const userRaw = localStorage.getItem('user');
    if (!userRaw) { alert('You must register'); navigate('/register'); return; }
    const u = JSON.parse(userRaw);
    const res = cancelOrder(orderIdToCancel, u.id);
    if (res.ok) {
      alert('Order cancelled');
      // update lists
      setCustomerResults((prev) => prev.filter((o)=>o.id !== orderIdToCancel));
      setUserOrders((prev)=>prev.filter((o)=>o.id !== orderIdToCancel));
    } else if (res.error === 'unauthorized') {
      alert('You can only cancel your own orders');
    } else if (res.error === 'not_found') {
      alert('Order not found');
    } else if (res.error === 'already_cancelled') {
      alert('Order already cancelled');
    } else {
      alert('Unable to cancel order');
    }
  };

  return (
    <div className="card">
      <h2>Cancel Order</h2>

      {!user ? (
        <div>
          <p style={{color:'#333'}}>You must register before cancelling orders.</p>
          <Link className="btn" to="/register">Register / Login</Link>
        </div>
      ) : (
        <div>
          <div style={{display:'flex',gap:8,marginBottom:12}}>
            <button className={mode==='mine'?'btn':'btn -ghost'} onClick={()=>{setMode('mine'); setCustomerResults([]);}}>My Orders</button>
            <button className={mode==='byCustomer'?'btn':'btn -ghost'} onClick={()=>{setMode('byCustomer'); setCustomerResults([]);}}>By Customer ID</button>
            <button className={mode==='manual'?'btn':'btn -ghost'} onClick={()=>{setMode('manual'); setCustomerResults([]);}}>By Order ID</button>
          </div>

          {mode === 'mine' && (
            <form onSubmit={submitHandler}>
              {userOrders.length > 0 ? (
                <select value={orderId} onChange={(e)=>setOrderId(e.target.value)}>
                  {userOrders.map(o=> (
                    <option key={o.id} value={String(o.id)}>{`${o.id} — ${o.product} (Qty ${o.quantity})`}</option>
                  ))}
                </select>
              ) : (
                <div>
                  <input
                    placeholder="Order ID (optional)"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                  />
                  <p style={{marginTop:8,color:'#666'}}>You have no active orders to cancel. You may enter an Order ID manually if you know it.</p>
                </div>
              )}

              <button type="submit">Cancel Order</button>
            </form>
          )}

          {mode === 'byCustomer' && (
            <div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <input placeholder="Enter Customer ID" value={customerIdInput} onChange={(e)=>setCustomerIdInput(e.target.value)} />
                <button className="btn" onClick={(e)=>{e.preventDefault(); submitHandler(e);}}>Search</button>
              </div>

              {customerResults.length > 0 && (
                <div style={{marginTop:12}}>
                  <h4>Orders for {customerIdInput}</h4>
                  <table className="small-table">
                    <thead><tr><th>S.NO</th><th>Order ID</th><th>Product</th><th>Qty</th><th>Amount</th><th>Action</th></tr></thead>
                    <tbody>
                      {customerResults.map((o, idx)=> (
                        <tr key={o.id}>
                          <td>{idx+1}</td>
                          <td style={{fontSize:12}}>{o.id}</td>
                          <td>{o.product}</td>
                          <td>{o.quantity}</td>
                          <td>${o.amount?.toFixed(2)}</td>
                          <td><button className="btn btn-danger" onClick={()=>cancelItem(o.id)}>Cancel</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {customerResults.length === 0 && customerIdInput && (
                <p style={{marginTop:8,color:'#666'}}>No active orders found for this Customer ID.</p>
              )}

            </div>
          )}

          {mode === 'manual' && (
            <form onSubmit={submitHandler}>
              <input
                placeholder="Order ID"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                required
              />

              <button type="submit">Cancel Order</button>
            </form>
          )}

        </div>
      )}

    </div>
  );
};

export default ReturnForm;
