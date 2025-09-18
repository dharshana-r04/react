import React from "react";

// Example data for Mittal Medicos
const pharmacyDetail = {
  name: "Mittal Medicos",
  address: "Guru Nanak Pura Mohalla",
  contact: "+91 9080907033",
  medicines: [
    { name: "Metformin", dosage: "500 mg", status: "in-stock" },
    { name: "Amlodipine", dosage: "5 mg", status: "low-stock" },
    { name: "Paracetamol", dosage: "650 mg", status: "out-stock" },
    { name: "Ibuprofen", dosage: "400 mg", status: "in-stock" },
    { name: "Atorvastatin", dosage: "10 mg", status: "low-stock" },
    { name: "Omeprazole", dosage: "20 mg", status: "in-stock" },
  ],
};

export default function PharmacyDetail() {
  const getStatusStyle = (status) => {
    switch (status) {
      case "in-stock": return { color: "green", fontWeight: "bold" };
      case "low-stock": return { color: "orange", fontWeight: "bold" };
      case "out-stock": return { color: "red", fontWeight: "bold" };
      default: return {};
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "in-stock": return "✔ In Stock";
      case "low-stock": return "⚠ Low Stock";
      case "out-stock": return "✘ Out of Stock";
      default: return "";
    }
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", margin: 40, textAlign: "center" }}>
      <h1>{pharmacyDetail.name}</h1>

      <table style={{ margin: "0 auto 40px auto", borderCollapse: "collapse", width: "60%", border: "1px solid black" }}>
        <tbody>
          <tr><td style={{ fontWeight: "bold", width: "30%" }}>PHARMACY NAME</td><td>{pharmacyDetail.name}</td></tr>
          <tr><td style={{ fontWeight: "bold", width: "30%" }}>ADDRESS</td><td>{pharmacyDetail.address}</td></tr>
          <tr><td style={{ fontWeight: "bold", width: "30%" }}>CONTACT INFO</td><td>{pharmacyDetail.contact}</td></tr>
        </tbody>
      </table>

      <table style={{ margin: "0 auto", borderCollapse: "collapse", width: "70%" }}>
        <thead>
          <tr style={{ backgroundColor: "#f5f5f5" }}>
            <th style={{ padding: 12 }}>Medicine</th>
            <th style={{ padding: 12 }}>Dosage</th>
            <th style={{ padding: 12 }}>Availability</th>
          </tr>
        </thead>
        <tbody>
          {pharmacyDetail.medicines.map((med, idx) => (
            <tr key={idx}>
              <td style={{ padding: 12 }}>{med.name}</td>
              <td style={{ padding: 12 }}>{med.dosage}</td>
              <td style={{ padding: 12, ...getStatusStyle(med.status) }}>{getStatusText(med.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
