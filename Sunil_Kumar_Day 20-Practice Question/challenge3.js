const express = require("express");

const app = express();
const PORT = 4000;

// Middleware to validate course ID
const validateCourseId = (req, res, next) => {
  const { id } = req.params;

  // Check if ID contains only numbers
  if (isNaN(id)) {
    return res.status(400).json({
      error: "Invalid course ID",
    });
  }

  next();
};

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to SkillSphere LMS API");
});

// Course Route with Middleware
app.get("/courses/:id", validateCourseId, (req, res) => {
  res.json({
    id: req.params.id,
    name: "React Mastery",
    duration: "6 weeks",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
