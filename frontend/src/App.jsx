import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CreateDID from "./pages/CreateDID";
import UploadCredential from "./pages/UploadCredential";
import SelectDisclosure from "./pages/SelectDisclosure";
import VerifyProof from "./pages/VerifyProof";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background: "#f0f0f0" }}>
        <Link to="/">Create DID</Link> |{" "}
        <Link to="/upload">Upload Credential</Link> |{" "}
        <Link to="/select">Selective Disclosure</Link> |{" "}
        <Link to="/verify">Verify Proof</Link>
      </nav>

      <Routes>
        <Route path="/" element={<CreateDID />} />
        <Route path="/upload" element={<UploadCredential />} />
        <Route path="/select" element={<SelectDisclosure />} />
        <Route path="/verify" element={<VerifyProof />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;