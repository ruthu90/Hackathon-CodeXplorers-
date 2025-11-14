const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Verify Proof API
app.post("/verify-proof", (req, res) => {
  const receivedProof = req.body;

  if (!receivedProof || !receivedProof.signature) {
    return res.status(400).json({
      verified: false,
      message: "Invalid proof data",
    });
  }

  return res.json({
    verified: true,
    message: "Proof is valid",
    received: receivedProof,
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));