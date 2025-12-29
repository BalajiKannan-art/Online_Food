import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Registration from "./pages/Registration";
import OrderList from "./pages/OrderList";
import AddOrder from "./pages/AddOrder";
import OrderDetails from "./pages/OrderDetails";
import OrderStatus from "./pages/OrderStatus";
import InventoryDashboard from "./pages/InventoryDashboard";
import ReturnForm from "./pages/ReturnForm";
import Customers from "./pages/Customers";

const App = () => {
  return (
    <BrowserRouter >
      <NavBar />

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/orders" element={<OrderList />} />
          <Route path="/add" element={<AddOrder />} />
          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route path="/status/:id" element={<OrderStatus />} />
          <Route path="/inventory" element={<InventoryDashboard />} />
          <Route path="/return" element={<ReturnForm />} />
          <Route path="/customers" element={<Customers />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
