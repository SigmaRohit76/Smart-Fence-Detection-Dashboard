// server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory event log
let events = [];

// Function to generate a random event
function generateRandomEvent() {
  return {
    timestamp: new Date().toISOString(),
    voltage: +(220 + Math.random() * 20).toFixed(2),  // 220V to 240V
    current: +(0.5 + Math.random() * 2).toFixed(2),   // 0.5A to 2.5A
    tamper: Math.random() > 0.9,                      // 10% chance
    relay: Math.random() > 0.5                        // 50% chance
  };
}

// Populate with initial 30 entries
for (let i = 0; i < 30; i++) {
  events.push(generateRandomEvent());
}

// Endpoint: Serve the last 20 events
app.get("/api/events", (req, res) => {
  // Add a new random event every time it's requested (to simulate live data)
  const newEvent = generateRandomEvent();
  events.push(newEvent);

  // Keep only the last 100 records
  if (events.length > 100) events.shift();

  res.json(events.slice(-20));
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
