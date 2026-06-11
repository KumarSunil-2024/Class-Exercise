const express = require("express");

const app = express();

// Global logging middleware
app.use((req, res, next) => {
  console.log(
    `[${new Date().toLocaleString()}] ${req.method} ${req.url}`
  ); // Log request details

  next(); // Continue request
});

app.get("/", (req, res) => {
  res.send("Welcome to Express Server");
});

app.get("/status", (req, res) => {
  res.json({
    server: "running",
    uptime: "OK",
  });
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});