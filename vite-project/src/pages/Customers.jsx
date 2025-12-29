import React, { useEffect, useState } from "react";
import "../styles/Customers.css";

const Customers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("users");
    setUsers(raw ? JSON.parse(raw) : []);
  }, []);

  return (
    <div className="card customers-card">
      <h2>Customers</h2>
      {users.length === 0 ? (
        <p>No customers registered yet.</p>
      ) : (
        <table className="customers-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Location</th>
              <th>Age</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.location}</td>
                <td>{u.age}</td>
                <td>{u.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Customers;
