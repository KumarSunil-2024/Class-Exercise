const express = require("express"); // Import Express framework

const app = express(); // Create Express application

app.get("/", (req, res) => { // Handle home route
  res.send("Welcome to Express Server"); // Send text response
});

app.get("/status", (req, res) => { // Bonus JSON route
  res.json({
    server: "running",
    uptime: "OK"
  }); // Send JSON response
});

app.listen(4000, () => { // Start server
  console.log("Server running on port 4000");
});