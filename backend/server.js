const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Store SOS requests temporarily
let sosRequests = [];

app.get("/", (req, res) => {
  res.send("Himachal Tourist Safety Backend is Running!");
});

// Receive SOS request
app.post("/api/sos", (req, res) => {
  const newSOS = {
    id: Date.now(),
    name: req.body.name,
    phone: req.body.phone,
    location: req.body.location,
    status: "Pending"
  };

  sosRequests.push(newSOS);

  res.status(201).json({
    message: "SOS request received successfully!",
    sos: newSOS
  });
});

// Get all SOS requests
app.get("/api/sos", (req, res) => {
  res.json(sosRequests);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});