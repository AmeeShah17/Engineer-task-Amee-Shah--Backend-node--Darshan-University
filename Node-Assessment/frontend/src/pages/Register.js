import React, { useState } from "react";
import { apiCall } from "../utils/api";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Register.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Staff",
    phone: "",
    city: "",
    country: ""
  });
function validateForm(form) {
  if (!form.name || form.name.trim().length < 2) return "Name must be at least 2 characters";
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(form.email)) return "Invalid email";
  if (!form.password || form.password.length < 6) return "Password must be at least 6 characters";
  if (!["Admin","Staff"].includes(form.role)) return "Invalid role";
  return null;
}

  const nav = useNavigate();
  const change = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    const err = validateForm(form);
if (err) { alert(err); return; }
    const res = await apiCall("/api/auth/register", "POST", form);
    

    if (res.user) {
      alert("Registered successfully! Please login.");
      nav("/");
    } else {
      alert(res.message || "Registration failed");
    }
    
  }

  return (
    <div className="reg-container">
      <div className="reg-card">
        <h2>Create Account</h2>
        <p className="subtext">Join the system. It only takes a few minutes.</p>

        <form onSubmit={submit} className="reg-grid">
          
          <div className="reg-field">
            <label>Name</label>
            <input value={form.name} onChange={(e) => change("name", e.target.value)} required />
          </div>

          <div className="reg-field">
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e) => change("email", e.target.value)} required />
          </div>

          <div className="reg-field">
            <label>Password</label>
            <input type="password" value={form.password} onChange={(e) => change("password", e.target.value)} required />
          </div>

          <div className="reg-field">
            <label>Role</label>
            <select value={form.role} onChange={(e) => change("role", e.target.value)}>
              <option>Staff</option>
              <option>Admin</option>
            </select>
          </div>

          <div className="reg-field">
            <label>Phone</label>
            <input value={form.phone} onChange={(e) => change("phone", e.target.value)} />
          </div>

          <div className="reg-field">
            <label>City</label>
            <input value={form.city} onChange={(e) => change("city", e.target.value)} />
          </div>

          <div className="reg-field full">
            <label>Country</label>
            <input value={form.country} onChange={(e) => change("country", e.target.value)} />
          </div>

          <button className="reg-btn" type="submit">Register</button>
        </form>

        <div className="reg-footer">
          <p>Already have an account?</p>
          <Link to="/">Login</Link>
        </div>
      </div>
    </div>
  );
}
