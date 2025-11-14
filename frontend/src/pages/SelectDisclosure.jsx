import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function SelectDisclosure() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [photo, setPhoto] = useState(null);

  const [proof, setProof] = useState(null);

  const generateProof = () => {
    const sharedFields = {};

    if (name) sharedFields.name = name;
    if (dob) sharedFields.dob = dob;
    if (address) sharedFields.address = address;
    if (aadhaar) sharedFields.aadhaarLast4 = aadhaar.slice(-4);
    if (photo) sharedFields.photo = "uploaded";

    const generatedProof = {
      id: "did:example:" + Math.random().toString(36).substring(2, 10),
      sharedFields,
      timestamp: new Date().toISOString(),
      signature: "fake-signature-" + Math.random().toString(36).substring(2, 8),
    };

    setProof(generatedProof);
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>Selective Disclosure</h2>
      <p>Select which fields you want to share.</p>

      {/* Input fields */}
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "6px", width: "250px" }}
        />
        <br /><br />

        <input
          type="date"
          onChange={(e) => setDob(e.target.value)}
          style={{ padding: "6px", width: "250px" }}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Address"
          onChange={(e) => setAddress(e.target.value)}
          style={{ padding: "6px", width: "250px" }}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Aadhaar Number"
          onChange={(e) => setAadhaar(e.target.value)}
          style={{ padding: "6px", width: "250px" }}
        />
        <br /><br />

        <input
          type="file"
          onChange={(e) => setPhoto(e.target.files[0])}
          style={{ padding: "6px" }}
        />
        <br /><br />

        <button
          onClick={generateProof}
          style={{
            padding: "10px 20px",
            background: "#444",
            color: "white",
            border: "1px solid #777",
            cursor: "pointer",
            borderRadius: "5px"
          }}
        >
          Generate Proof
          {proof && (
  <div style={{ marginTop: "20px" }}>
    <h3>QR Code:</h3>
    <QRCodeCanvas 
      value={JSON.stringify(proof)} 
      size={180} 
      bgColor="#ffffff" 
      fgColor="#000000"
    />
  </div>
)}
        </button>
      </div>

      {/* Output */}
      {proof && (
        <div style={{ marginTop: "20px", background: "#222", padding: "15px" }}>
          <h3>Generated Proof:</h3>
          <pre style={{ color: "white" }}>
            {JSON.stringify(proof, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}