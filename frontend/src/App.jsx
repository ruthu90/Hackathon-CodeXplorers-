import React, { useState } from "react";
import SelectDisclosure from "./pages/SelectDisclosure";
import VerifyProof from "./pages/VerifyProof";
export default function App() {
  const [page, setPage] = useState("home");

const [did, setDid] = useState("");
const[fileName, setFileName] = useState("");

const generateDID = () => {
  const random = Math.random().toString(36).substring(2, 10);
  const newDid = `did:example:${random}`;
  setDid(newDid);
  alert("Your DID is: " + newDid);
};
  return (
    <div style={{ padding: "20px" }}>
      <h1>Selective Disclosure Web App</h1>
      <p>Your Privacy. Your Control.</p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
          marginBottom: "20px",
        }}
      >
        <button onClick={() => setPage("did")}>Create DID</button>
        <button onClick={() => setPage("upload")}>Upload Credential</button>
        <button onClick={() => setPage("select")}>Selective Disclosure</button>
        <button onClick={() => setPage("verify")}>Verify Proof</button>
      </div>

     {page === "did" && (
  <div>
    <h2>Create DID</h2>
    <p>Click the button to generate a DID (Decentralized Identifier)</p>

    <button
      onClick={generateDID}
      style={{ padding: "10px 20px", marginTop: "10px" }}
    >
      Generate DID
    </button>

    {did ? (
      <div
        style={{
          marginTop: "20px",
          padding: "12px",
          background: "#111827",
          color: "white",
          borderRadius: "6px",
          fontFamily: "monospace",
          display: "inline-block"
        }}
      >
        <strong>Your DID:</strong> {did}
      </div>
    ) : (
      <p style={{ color: "#777" }}>No DID generated yet.</p>
    )}
  </div>
)}

     {page === "upload" && (
  <div>
    <h2>Upload Credential</h2>
    <p>Select your Aadhaar / PAN credential file (image or PDF).</p>

    <input
      type="file"
      accept="image/*,application/pdf"
      onChange={(e) => {
        const file = e.target.files[0];
        if (file) {
          setFileName(file.name);
        }
      }}
      style={{ marginTop: "15px" }}
    />

    {/* Show uploaded file name */}
    {fileName ? (
      <div
        style={{
          marginTop: "15px",
          padding: "10px",
          background: "#1f2937",
          color: "white",
          borderRadius: "6px",
          display: "inline-block",
        }}
      >
        Uploaded File: {fileName}
      </div>
    ) : (
      <p style={{ color: "#777" }}>No file uploaded yet.</p>
    )}
  </div>
)}

     {page === "select" && <SelectDisclosure />}

     {page === "verify" && <VerifyProof />}
      
    </div>
  );
}