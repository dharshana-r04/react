import React, { useState } from "react";

const records = [
  {
    title: "Scan Reports",
    details: "Lab report (HbA1c, 12 Aug 2025)",
    status: "complete",
    content: "Lab report PDF or image here",
  },
  {
    title: "Prescriptions",
    details: "Dr. Sharma — 12 Aug 2025",
    status: "under",
    content: "Prescription document content",
  },
  {
    title: "Discharge Summary",
    details: "Doe Clinic — 20 May 2025",
    status: "complete",
    content: "Discharge summary content",
  },
  {
    title: "Doctor Notes",
    details: "Follow up advice — 12 Aug 2025",
    status: "complete",
    content: "Doctor detailed notes",
  },
];

function HealthRecords() {
  const [viewContent, setViewContent] = useState("");
  const [showView, setShowView] = useState(false);

  return (
    <div className="section">
      <h2>Health Records</h2>
      <div className="card-container">
        {records.map((rec, idx) => (
          <div className="record-card" key={idx}>
            <div className="record-header">
              <h4>{rec.title}</h4>
              <span className={`status ${rec.status}`}>{rec.status}</span>
            </div>
            <p className="details">{rec.details}</p>
            <button
              className="btn-view"
              onClick={() => {
                setViewContent(rec.content);
                setShowView(true);
              }}
            >
              View
            </button>
          </div>
        ))}
      </div>

      {showView && (
        <div className="modal-bg" style={{ display: "flex" }}>
          <div className="modal">
            <span className="modal-close" onClick={() => setShowView(false)}>
              &times;
            </span>
            <h3>Health Record</h3>
            <div>{viewContent}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HealthRecords;
