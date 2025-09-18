import React from "react";

const history = [
  {
    date: "Aug 12, 2025",
    condition: "Diabetes Follow-up",
    action: "Increased Metformin to 500 mg",
    doctor: "Dr. Sharmila",
    status: "need",
  },
  {
    date: "May 20, 2025",
    condition: "Chest Infection",
    action: "Prescribed Amoxicillin 500 mg",
    doctor: "Dr. Abhinya",
    status: "under",
  },
  {
    date: "Jan 15, 2024",
    condition: "Hypertension",
    action: "Started Amlodipine 5 mg",
    doctor: "Dr. Ramesh",
    status: "stable",
  },
  {
    date: "Sep 2, 2023",
    condition: "General Check-up",
    action: "No medication",
    doctor: "Dr. Dharani",
    status: "normal",
  },
  {
    date: "Apr 10, 2022",
    condition: "Appendectomy (Surgery)",
    action: "Post-op antibiotics",
    doctor: "Dr. Suresh",
    status: "complete",
  },
];

function MedicalHistory() {
  return (
    <div className="section">
      <h2>Medical History</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Condition / Event</th>
            <th>Medication / Action</th>
            <th>Doctor</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item, idx) => (
            <tr key={idx}>
              <td>{item.date}</td>
              <td>{item.condition}</td>
              <td>{item.action}</td>
              <td>{item.doctor}</td>
              <td>
                <span className={`status ${item.status}`}>
                  {item.status.replace(/^\w/, (c) => c.toUpperCase())}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MedicalHistory;
