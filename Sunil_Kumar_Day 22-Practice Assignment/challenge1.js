const express = require("express");
const app = express();

const { validateCourse, validationResult } = require("./challenge2");
const apiLimiter = require("./challenge3");

app.use(express.json());

// Apply rate limiting to all API routes
app.use("/api", apiLimiter);

// In-memory database
let courses = [
  { id: 1, name: "Node.js", duration: "4 Weeks" },
  { id: 2, name: "React", duration: "6 Weeks" },
];

// GET all courses
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// GET single course
app.get("/api/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));

  if (!course) {
    return res.status(404).json({
      error: "Course not found",
    });
  }

  res.json(course);
});

// POST create course
app.post("/api/courses", validateCourse, (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: errors.array()[0].msg,
    });
  }

  const course = {
    id: courses.length + 1,
    name: req.body.name,
    duration: req.body.duration,
  };

  courses.push(course);

  res.status(201).json(course);
});

// PUT update course
app.put("/api/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));

  if (!course) {
    return res.status(404).json({
      error: "Course not found",
    });
  }

  course.name = req.body.name;
  course.duration = req.body.duration;

  res.json(course);
});

// DELETE course
app.delete("/api/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));

  if (!course) {
    return res.status(404).json({
      error: "Course not found",
    });
  }

  courses = courses.filter((c) => c.id !== parseInt(req.params.id));

  res.json({
    message: "Course deleted successfully",
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
