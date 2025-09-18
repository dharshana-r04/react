import React, { useState } from "react";

const pharmacyData = [
  { name: "Mittal Medicos", address: "Guru Nanak Pura Mohalla", match: "high", link: "pharmacy-mittal" },
  { name: "Pardeep Medicos", address: "Patiala Gate", match: "high", link: "pharmacy-pardeep" },
  { name: "Prem Medical Store", address: "Dharamshala Bhawra Bazar", match: "high", link: "pharmacy-prem" },
  { name: "Mannat Medicos", address: "Chodry Majra Road", match: "medium", link: "pharmacy-mannat" },
  { name: "Raja Medical Hall", address: "Inside Alohran Gate", match: "medium", link: "pharmacy-raja-hall" },
  { name: "Raja Distributors", address: "ATMA RAM COLONY", match: "medium", link: "pharmacy-raja-dist" },
  { name: "Nabha Medical", address: "Bouran Gate, Malerkotla Road", match: "medium", link: "pharmacy-nabha" },
  { name: "Punjab Medical Store", address: "Circular Road, near Pal Nursing Home", match: "low", link: "pharmacy-punjab" },
  { name: "Royal Medical Store", address: "Choudhary Majra Road", match: "low", link: "pharmacy-royal" },
  { name: "Vijay Health Care Vision", address: "Nabha-Channo Road", match: "low", link: "pharmacy-vijay" },
  { name: "Dhanjal Medical Hall", address: "Opposite the Hospital", match: "low", link: "pharmacy-dhanjal" },
  { name: "Goyal Pharmacy", address: "Patiala Road", match: "low", link: "pharmacy-goyal" },
];

export default function PharmacyList() {
  const [search, setSearch] = useState("");
  const [matchFilter, setMatchFilter] = useState("");
  const [location, setLocation] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  const filtered = pharmacyData.filter((pharmacy) => {
    const matchesSearch =
      pharmacy.name.toLowerCase().includes(search.toLowerCase()) ||
      pharmacy.address.toLowerCase().includes(search.toLowerCase());
    const matchesMatch = !matchFilter || pharmacy.match === matchFilter;
    const matchesLocation = !location || pharmacy.address.toLowerCase().includes(location.toLowerCase());
    return matchesSearch && matchesMatch && matchesLocation;
  });

  const handleRowClick = (link) => {
    window.location.href = `/${link}`;
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif", background: "#f8f9fa" }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>PHARMACY LIST</h1>

      <div style={{ maxWidth: 900, margin: "0 auto 20px auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <input
          type="text"
          placeholder="Search pharmacy or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc", width: 300 }}
        />
        <div style={{ position: "relative" }}>
          <button onClick={() => setShowFilter(!showFilter)} style={{ padding: "10px 15px", borderRadius: 8, border: "1px solid #ccc", background: "#fff", cursor: "pointer" }}>
            ⚙ Filters
          </button>
          {showFilter && (
            <div style={{ position: "absolute", right: 0, top: 45, background: "#fff", border: "1px solid #ccc", borderRadius: 8, padding: 10, boxShadow: "0 2px 10px rgba(0,0,0,0.1)", width: 220, zIndex: 100 }}>
              <label style={{ display: "block", marginBottom: 8 }}>Prescription Match %</label>
              <select style={{ width: "100%", padding: 6, marginBottom: 10, borderRadius: 6 }} value={matchFilter} onChange={(e) => setMatchFilter(e.target.value)}>
                <option value="">All</option>
                <option value="high">High (&gt;70%)</option>
                <option value="medium">Medium (40-70%)</option>
                <option value="low">Low (&lt;40%)</option>
              </select>
              <label style={{ display: "block", marginBottom: 8 }}>Nearby Location</label>
              <input
                type="text"
                placeholder="Enter location..."
                style={{ width: "100%", padding: 6, borderRadius: 6 }}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          )}
        </div>
      </div>

      <table style={{ width: "90%", maxWidth: 900, margin: "0 auto", borderCollapse: "collapse", background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", borderRadius: 8, overflow: "hidden" }}>
        <thead>
          <tr style={{ background: "#f1f3f5" }}>
            <th style={{ padding: 12, textAlign: "left" }}>Pharmacy Name</th>
            <th style={{ padding: 12, textAlign: "left" }}>Location / Address</th>
            <th style={{ padding: 12, textAlign: "left" }}>Prescription Match %</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((pharmacy, i) => (
            <tr key={i} style={{ cursor: "pointer" }} onClick={() => handleRowClick(pharmacy.link)}>
              <td style={{ padding: 12, color: "#007bff", textDecoration: "underline" }}>{pharmacy.name}</td>
              <td style={{ padding: 12 }}>{pharmacy.address}</td>
              <td style={{ padding: 12, color: pharmacy.match === "high" ? "#2b8a3e" : pharmacy.match === "medium" ? "#d97706" : "#c92a2a", fontWeight: "bold" }}>
                {pharmacy.match === "high" ? "High" : pharmacy.match === "medium" ? "Medium" : "Low"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
