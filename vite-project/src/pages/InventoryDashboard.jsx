import React, { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import "../styles/Grid.css";

const InventoryDashboard = () => {
  const { inventory } = useContext(OrderContext);

  return (
    <div style={{}}>
      <h2 className="title">Inventory Dashboard</h2>
      <div className="grid">
        {Object.keys(inventory).map((item) => (
          <div className={`stock ${inventory[item] < 5 ? "low" : ""}`} key={item}>
            <h4>{item}</h4>
            <p>{inventory[item]} items</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InventoryDashboard;
