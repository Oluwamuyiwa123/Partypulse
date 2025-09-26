// backend/server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple storage (JSON file)
const eventsFile = path.join(__dirname, "events.json");

// Load events
app.get("/api/events", (req, res) => {
  if (!fs.existsSync(eventsFile)) {
    return res.json([]);
  }
  const events = JSON.parse(fs.readFileSync(eventsFile, "utf-8"));
  res.json(events);
});

// Add new event
app.post("/api/events", (req, res) => {
  const newEvent = req.body;

  let events = [];
  if (fs.existsSync(eventsFile)) {
    events = JSON.parse(fs.readFileSync(eventsFile, "utf-8"));
  }

  events.push(newEvent);
  fs.writeFileSync(eventsFile, JSON.stringify(events, null, 2));

  res.json({ message: "Event created successfully!", event: newEvent });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
