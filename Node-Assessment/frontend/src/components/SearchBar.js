// src/components/SearchBar.js
import React from "react";

export default function SearchBar({
  showSearch = true,
  q,
  setQ,
  country,
  setCountry,
  onSearch,    // invoked for Search (name/email)
  onFilter,    // invoked for Filter (country)
  onClear
}) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
      {showSearch && (
        <>
          <input
            placeholder="Search by name or email"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ padding: 8, borderRadius: 8, border: "1px solid #e6eefc", width: 320 }}
          />
          <button className="btn primary" onClick={onSearch}>Search</button>
        </>
      )}

      <input
        placeholder="Filter by country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        style={{ padding: 8, borderRadius: 8, border: "1px solid #e6eefc", width: 220 }}
      />
      <button className="btn" onClick={onFilter}>Filter</button>

      <button className="btn" onClick={onClear}>Clear</button>
    </div>
  );
}
