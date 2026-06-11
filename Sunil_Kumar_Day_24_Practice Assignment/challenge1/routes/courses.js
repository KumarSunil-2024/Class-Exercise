const express = require("express");
const router = express.Router();

const courses = [
  { id: 1, title: "Node.js Basics" },
  { id: 2, title: "MongoDB Essentials" },
];

router.get("/", (req, res) => {
  res.status(200).json(courses);
});

router.get("/:id", (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  res.status(200).json(course);
});

module.exports = router;
