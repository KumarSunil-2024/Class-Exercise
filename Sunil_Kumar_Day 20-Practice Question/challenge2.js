const express = require("express");

const app = express();
const PORT = 4000;

// Challenge 1: Root Route
app.get("/", (req, res) => {
  res.send("Welcome to SkillSphere LMS API");
});

// Challenge 2: Dynamic Course Route
app.get("/courses/:id", (req, res) => {
  const courseId = req.params.id;

  res.json({
    id: courseId,
    name: "React Mastery",
    duration: "6 weeks",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
