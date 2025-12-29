import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";

const Registration = () => {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    const id = Date.now();
    const user = { id, name, location, age, phone };

    // Save current user and append to users list
    const usersRaw = localStorage.getItem("users");
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    // Also set as current user shortcut
    localStorage.setItem("user", JSON.stringify(user));

    alert(`Registered. Your ID: ${id}`);
    navigate("/");
  };

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submitHandler} className="form">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
        <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" required />
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" required />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" required />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Registration;
