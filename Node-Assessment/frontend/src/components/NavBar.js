// src/components/NavBar.js
import React from "react";
import { getUser, logout } from "../utils/auth";

export default function NavBar(){
  const user = getUser() || {};
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <h2 style={{ margin: 0, color: "#0b1220" }}>Dashboard</h2>
        <div style={{ color: "#6b7280", fontSize: 13 }}>Welcome back</div>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 700 }}>{user?.name}</div>
          <div style={{ color: "#6b7280", fontSize: 12 }}>{user?.role}</div>
        </div>
        <button className="btn" onClick={logout} style={{ background: "#111827", color: "#fff" }}>Logout</button>
      </div>
    </div>
  );
}
