const express = require("express"); // Import Express framework

const app = express(); // Create Express application

app.get("/", (req, res) => {
  // Handle home route
  res.send("Welcome to Express Server");
});

app.get("/status", (req, res) => {
  // Bonus status route
  res.json({
    server: "running",
    uptime: "OK",
  });
});

app.get("/products", (req, res) => {
  // Handle products route
  const name = req.query.name; // Get query parameter

  if (name) {
    // Check product name
    res.json({ query: name }); // Bonus JSON response
  } else {
    res.send("Please provide a product name"); // Missing parameter
  }
});

app.listen(4000, () => {
  // Start server
  console.log("Server running on port 4000");
});
