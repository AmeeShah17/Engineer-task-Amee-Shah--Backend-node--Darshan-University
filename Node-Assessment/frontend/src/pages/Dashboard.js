// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import SearchBar from "../components/SearchBar";
import UserTable from "../components/UserTable";
import { apiCall } from "../utils/api";
import { getToken, getUser, saveUser } from "../utils/auth";
import "../styles/dashboard.css";

export default function Dashboard() {
  const token = getToken();
  const currentUser = getUser();
  const isAdmin = currentUser.role === "Admin";

  const [users, setUsers] = useState([]);
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("");
  const [me, setMe] = useState(null);
  const [editingMe, setEditingMe] = useState(false);
  const [meForm, setMeForm] = useState({});

  // For Admin edit modal
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({});

  async function loadUsers() {
    const res = await apiCall("/api/users", "GET", null, token);
    setUsers(res.users || []);
  }

  async function loadMe() {
    const res = await apiCall("/api/users/me", "GET", null, token);
    if (res.user) {
      setMe(res.user);
      saveUser(res.user);
      setMeForm({
        name: res.user.name,
        email: res.user.email,
        phone: res.user.phone || "",
        city: res.user.city || "",
        country: res.user.country || ""
      });
    }
  }

  async function searchByQ() {
    if (!q) return alert("Enter a search term");
    const res = await apiCall(`/api/users?q=${q}`, "GET", null, token);
    setUsers(res.users || []);
  }

  async function filterByCountry() {
    if (!country) return alert("Enter a country");
    const res = await apiCall(`/api/users?country=${country}`, "GET", null, token);
    setUsers(res.users || []);
  }

  async function clearAll() {
    setQ("");
    setCountry("");

    if (isAdmin) loadUsers();
    else {
      await loadMe();
      setUsers([]);
    }
  }

  async function updateMe() {
    const res = await apiCall(`/api/users/${me.id}`, "PUT", meForm, token);
    if (res.user) {
      alert("Profile Updated");
      setMe(res.user);
      saveUser(res.user);
      setEditingMe(false);
    }
  }

  async function onDelete(id) {
    if (!window.confirm("Delete user?")) return;
    const res = await apiCall(`/api/users/${id}`, "DELETE", null, token);
    if (res.message) {
      alert("User deleted");
      loadUsers();
    }
  }

  function onEdit(user) {
    setEditingUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      city: user.city || "",
      country: user.country || "",
      role: user.role
    });
  }

  async function saveUserEdit() {
    const res = await apiCall(`/api/users/${editingUser.id}`, "PUT", editForm, token);
    if (res.user) {
      alert("Updated");
      setEditingUser(null);
      loadUsers();
    }
  }

  const viewUser = async (id) => {
    const res = await apiCall(`/api/users/${id}`, "GET", null, token);
    if (!res.user) return alert("Unable to load user");
    const u = res.user;
    alert(`
Name: ${u.name}
Email: ${u.email}
Phone: ${u.phone || "-"}
City: ${u.city || "-"}
Country: ${u.country || "-"}
Role: ${u.role}
`);
  };

  useEffect(() => {
    if (isAdmin) loadUsers();
    else loadMe();
  }, []);

  return (
    <div className="page-container">

      

      <div className="content-container">
        <NavBar />
        {/* SEARCH + FILTER */}
        <div className="card-modern">
          <SearchBar
            showSearch={isAdmin}
            q={q}
            setQ={setQ}
            country={country}
            setCountry={setCountry}
            onSearch={searchByQ}
            onFilter={filterByCountry}
            onClear={clearAll}
          />
        </div>

        {/* SELF PROFILE (Admin + Staff) */}
        {me && (
          <div className="card-modern profile-card">
         {!editingMe ? (
  <>
    <h2>{me.name} (You)</h2>
    <p className="muted">{me.email} • {me.role}</p>

    <p><strong>Phone:</strong> {me.phone || "-"}</p>
    <p><strong>City:</strong> {me.city || "-"}</p>
    <p><strong>Country:</strong> {me.country || "-"}</p>

    <button className="btn primary" onClick={() => setEditingMe(true)}>Edit Profile</button>
  </>
) : (
  <>
    <h2>Edit Your Profile</h2>

    <div className="form-grid">

      <label>
        <span className="lbl">Name</span>
        <input
          value={meForm.name}
          onChange={(e) => setMeForm({ ...meForm, name: e.target.value })}
        />
      </label>

      <label>
        <span className="lbl">Email</span>
        <input
          value={meForm.email}
          onChange={(e) => setMeForm({ ...meForm, email: e.target.value })}
        />
      </label>

      <label>
        <span className="lbl">Phone</span>
        <input
          value={meForm.phone}
          onChange={(e) => setMeForm({ ...meForm, phone: e.target.value })}
        />
      </label>

      <label>
        <span className="lbl">City</span>
        <input
          value={meForm.city}
          onChange={(e) => setMeForm({ ...meForm, city: e.target.value })}
        />
      </label>

      <label>
        <span className="lbl">Country</span>
        <input
          value={meForm.country}
          onChange={(e) => setMeForm({ ...meForm, country: e.target.value })}
        />
      </label>

    </div>

    <br/>

    <button className="btn primary" onClick={updateMe}>Save</button>
    <button className="btn" onClick={() => setEditingMe(false)}>Cancel</button>
  </>
)}

          </div>
        )}

        {/* USER TABLE */}
        {isAdmin && (
          <div className="card-modern">
            <UserTable
              users={users}
              onView={viewUser}
              onEdit={onEdit}
              onDelete={onDelete}
              isAdmin={isAdmin}
            />
          </div>
        )}

        {/* ADMIN EDIT MODAL */}
   {editingUser && (
  <div className="edit-modal">
    <div className="edit-box">

      <h2 style={{ marginBottom: 20 }}>Edit User</h2>

      <div className="form-grid">

        <label>
          <span className="lbl">Name</span>
          <input
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
          />
        </label>

        <label>
          <span className="lbl">Email</span>
          <input
            value={editForm.email}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
          />
        </label>

        <label>
          <span className="lbl">Phone</span>
          <input
            value={editForm.phone}
            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
          />
        </label>

        <label>
          <span className="lbl">City</span>
          <input
            value={editForm.city}
            onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
          />
        </label>

        <label>
          <span className="lbl">Country</span>
          <input
            value={editForm.country}
            onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}
          />
        </label>

        <label>
          <span className="lbl">Role</span>
          <select
            value={editForm.role}
            onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
          >
            <option value="Admin">Admin</option>
            <option value="Staff">Staff</option>
          </select>
        </label>

      </div>

      <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
        <button className="btn primary" onClick={saveUserEdit}>Save</button>
        <button className="btn" onClick={() => setEditingUser(null)}>Cancel</button>
      </div>
    </div>
  </div>
)}


      </div>
    </div>
  );
}
