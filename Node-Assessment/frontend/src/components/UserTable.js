// src/components/UserTable.js
import React from "react";

export default function UserTable({ users, onView, onEdit, onDelete, isAdmin }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
            <th style={{ padding: 10 }}>ID</th>
            <th style={{ padding: 10 }}>Name</th>
            <th style={{ padding: 10 }}>Email</th>
            <th style={{ padding: 10 }}>Role</th>
            <th style={{ padding: 10 }}>Country</th>
            <th style={{ padding: 10 }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: 10 }}>{u.id}</td>
              <td style={{ padding: 10 }}>{u.name}</td>
              <td style={{ padding: 10 }}>{u.email}</td>
              <td style={{ padding: 10 }}>{u.role}</td>
              <td style={{ padding: 10 }}>{u.country}</td>

              <td style={{ padding: 10, display: "flex", gap: 8 }}>
                <button className="btn" onClick={() => onView(u.id)}>View</button>

                {isAdmin && (
                  <>
                    <button className="btn primary" onClick={() => onEdit(u)}>Edit</button>
                    <button
                      className="btn"
                      style={{ background: "#dc2626", color: "white" }}
                      onClick={() => onDelete(u.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
