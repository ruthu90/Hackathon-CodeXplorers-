import React, { useState } from "react";
import QrScanner from "qr-scanner";

export default function VerifyProof() {

  const [result, setResult] = useState("");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    QrScanner.scanImage(file)
      .then((decoded) => {
        setResult(decoded);
      })
      .catch((err) => {
        console.error(err);
        alert("Invalid or unreadable QR code");
      });
  };

  return (
    <div className="container">
      <h2>Verify Proof</h2>
      <p>Upload the QR code image to verify user identity.</p>

      <input type="file" onChange={handleFileUpload} />

      {result && (
        <div className="qr-box">
          <h3>Verified Data:</h3>
          <pre style={{ color: "lime", whiteSpace: "pre-wrap" }}>
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}