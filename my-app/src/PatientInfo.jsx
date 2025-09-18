import React, { useState } from "react";

function PatientInfo() {
  const [patient, setPatient] = useState({
    pName: "DHARSHANA",
    pAge: "19",
    pBlood: "B+ve",
    pGender: "Female",
    pAddress: "Erode",
    pOcc: "Engineer",
    pContact: "+91 62048 10380",
  });

  const [showEdit, setShowEdit] = useState(false);
  const [formData, setFormData] = useState(patient);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setPatient(formData);
    setShowEdit(false);
  };

  return (
    <div className="section">
      <h2>Personal Info</h2>
      <div className="personal-info">
        <table className="info-table">
          <tbody>
            {Object.keys(patient).map((key) => (
              <tr key={key}>
                <th>{key.replace("p", "")}</th>
                <td>{patient[key]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Only the edit button at top-right corner */}
        <button
          className="edit-link"
          style={{ position: "absolute", top: "25px", right: "25px" }}
          onClick={() => setShowEdit(true)}
        >
          Edit Changes
        </button>
      </div>

      {showEdit && (
        <div className="modal-bg" style={{ display: "flex" }}>
          <div className="modal">
            <span className="modal-close" onClick={() => setShowEdit(false)}>
              &times;
            </span>
            <h3>Edit Personal Info</h3>
            <form onSubmit={handleSave}>
              {Object.keys(formData).map((key) => (
                <input
                  key={key}
                  name={key}
                  placeholder={key.replace("p", "")}
                  value={formData[key]}
                  onChange={handleChange}
                />
              ))}
              <button type="submit" className="btn">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientInfo;
