import React, { createContext, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const priceList = {
    Pizza: 8.99,
    Burger: 6.5,
    Sandwich: 5.25,
    Pasta: 7.0,
    Fries: 3.5,
    Noodles: 6.0,
    "Fried Rice": 6.5,
    Biryani: 9.0,
    Shawarma: 5.5,
    Taco: 4.5,
    "Hot Dog": 3.0,
    Momos: 6.0,
  };

  // stock (numbers of available items)
  const initialStock = {
    Pizza: 20,
    Burger: 15,
    Sandwich: 12,
    Pasta: 10,
    Fries: 25,
    Noodles: 14,
    "Fried Rice": 16,
    Biryani: 18,
    Shawarma: 10,
    Taco: 12,
    "Hot Dog": 10,
    Momos: 20,
  };

  const [orders, setOrders] = useState([]);

  const [stock, setStock] = useState(initialStock);
  const [prices] = useState(priceList);

  const addOrder = (product, quantity, userId = null) => {
    const qty = Number(quantity);
    const price = prices[product] || 0;
    const newOrder = {
      id: Date.now(),
      product,
      quantity: qty,
      price,
      amount: Number((price * qty).toFixed(2)),
      status: "pending",
      userId,
    };

    setOrders((prev) => [...prev, newOrder]);

    setStock((prev) => ({ ...prev, [product]: (prev[product] || 0) - qty }));
  };

  const payOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "placed" } : o))
    );
  };

  const updateQuantity = (id, amount) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, quantity: o.quantity + amount } : o))
    );
  };

  const processReturn = (product, quantity) => {
    setStock((prev) => ({ ...prev, [product]: (prev[product] || 0) + quantity }));
  };

  const cancelOrder = (orderId, userId) => {
    const ord = orders.find((o) => String(o.id) === String(orderId));
    if (!ord) {
      return { ok: false, error: "not_found" };
    }
    if (!ord.userId || String(ord.userId) !== String(userId)) {
      return { ok: false, error: "unauthorized" };
    }
    if (ord.status === "cancelled") {
      return { ok: false, error: "already_cancelled" };
    }

    // mark cancelled and restock
    setOrders((prev) => prev.map((o) => (o.id === ord.id ? { ...o, status: "cancelled" } : o)));
    setStock((prev) => ({ ...prev, [ord.product]: (prev[ord.product] || 0) + ord.quantity }));
    return { ok: true };
  };

  const getTotal = (order) => {
    return Number((order.price * order.quantity).toFixed(2));
  };

  return (
    <OrderContext.Provider
      value={{ orders, stock, inventory: stock, prices, addOrder, payOrder, updateQuantity, processReturn, cancelOrder, getTotal }}
    >
      {children}
    </OrderContext.Provider>
  );
};
