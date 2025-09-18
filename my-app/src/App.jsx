import React from "react";
import PatientInfo from "./PatientInfo";
import MedicalHistory from "./MedicalHistory";
import HealthRecords from "./HealthRecords";
import PharmacyList from "./PharmacyList";
import PharmacyDetail from "./PharmacyDetail";
import DoctorsList from "./DoctorList";
import "./style.css";

function App() {
  return (
    <div>
      <h1>Patient ID : 74</h1>

      <DoctorsList/>
    </div>
  );
}

export default App;
