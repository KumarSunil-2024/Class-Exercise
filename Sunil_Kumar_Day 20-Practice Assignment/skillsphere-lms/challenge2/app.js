const express = require("express");
const logger = require("./middleware/Logger");

const app = express();

// Custom Logging Middleware
app.use(logger);

// Built-in Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to SkillSphere LMS");
});

// POST /users
app.post("/users", (req, res) => {
  const userData = req.body;

  res.status(201).json({
    message: "User created successfully",
    data: userData,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
