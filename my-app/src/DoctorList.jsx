import React, { useState } from "react";

// Doctors Data
const doctors = [
  { 
    name: "Dr. Rajesh Kumar", 
    specialization: "General Physician", 
    experience: "10 yrs", 
    location: "Delhi", 
    language: "English, Hindi", 
    image: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png" 
  },
  { 
    name: "Dr. Meera Singh", 
    specialization: "Cardiologist", 
    experience: "8 yrs", 
    location: "Mumbai", 
    language: "English, Marathi", 
    image: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png" 
  },
  { 
    name: "Dr. Anil Verma", 
    specialization: "Pediatrician", 
    experience: "12 yrs", 
    location: "Bangalore", 
    language: "English, Kannada", 
    image: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png" 
  },
  { 
    name: "Dr. Priya Sharma", 
    specialization: "Dermatologist", 
    experience: "5 yrs", 
    location: "Hyderabad", 
    language: "English, Telugu", 
    image: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png" 
  },
];

export default function DoctorsList() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6">
      <div className="flex justify-between w-full max-w-4xl mb-4">
        <h1 className="text-2xl font-bold">DOCTORS LIST</h1>
        <button className="text-sm px-4 py-2 border rounded-md hover:bg-gray-100">
          ADD FILTERS
        </button>
      </div>

      {/* Doctors Table */}
      <table className="table-auto border-collapse border border-gray-300 w-full max-w-4xl">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2 text-left">Doctor Name</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Specialization</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Experience</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Location</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Language</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc, index) => (
            <tr 
              key={index} 
              className="hover:bg-gray-50 cursor-pointer"
              onClick={() => setSelectedDoctor(doc)}
            >
              <td className="border border-gray-300 px-4 py-2 text-blue-600 underline">{doc.name}</td>
              <td className="border border-gray-300 px-4 py-2">{doc.specialization}</td>
              <td className="border border-gray-300 px-4 py-2">{doc.experience}</td>
              <td className="border border-gray-300 px-4 py-2">{doc.location}</td>
              <td className="border border-gray-300 px-4 py-2">{doc.language}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Doctor Identity Card Popup */}
      {selectedDoctor && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          {/* Flash Card */}
          <div className="relative bg-white rounded-xl shadow-2xl p-8 flex gap-6 items-center w-[500px]">
            
            {/* Table Info */}
            <table className="border-collapse border border-gray-400 text-sm flex-1">
              <tbody>
                <tr>
                  <td className="border px-4 py-2 font-bold">NAME</td>
                  <td className="border px-4 py-2">{selectedDoctor.name}</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2 font-bold">SPECIALIZATION</td>
                  <td className="border px-4 py-2">{selectedDoctor.specialization}</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2 font-bold">EXPERIENCE</td>
                  <td className="border px-4 py-2">{selectedDoctor.experience}</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2 font-bold">LOCATION</td>
                  <td className="border px-4 py-2">{selectedDoctor.location}</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2 font-bold">LANGUAGE</td>
                  <td className="border px-4 py-2">{selectedDoctor.language}</td>
                </tr>
              </tbody>
            </table>

            {/* Profile Image */}
            <img 
              src={selectedDoctor.image} 
              alt="Profile" 
              className="w-28 h-28 rounded-full"
            />

            {/* Close Button */}
            <button 
              className="absolute top-2 right-2 text-red-600 font-bold text-xl"
              onClick={() => setSelectedDoctor(null)}
            >
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
}