import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [form, setForm] = useState({
    certificateId: "",
    studentName: "",
    courseName: "",
    collegeName: "",
    issueDate: "",
    validUntil: "",
    status: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:8080/certificate", form);
      alert("Certificate Added Successfully");
    } catch (err) {
      alert("Error adding certificate");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-2xl font-bold mb-6">Certificate Management</h1>

      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-lg font-semibold mb-4">Add Certificate</h2>

        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            value={form[key]}
            onChange={handleChange}
            placeholder={key.replace(/([A-Z])/g, " $1")}
            className="w-full border p-2 rounded mb-3 text-sm"
            type={key.includes("Date") ? "date" : "text"}
          />
        ))}

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white p-2 rounded mt-2"
        >
          Add Certificate
        </button>
      </div>
    </div>
  );
}