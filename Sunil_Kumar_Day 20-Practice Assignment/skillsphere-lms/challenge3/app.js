const express = require("express");

const app = express();

// Set EJS as view engine
app.set("view engine", "ejs");

// Sample course data
const courses = [
  { id: 1, title: "Node.js Fundamentals" },
  { id: 2, title: "Express.js Mastery" },
  { id: 3, title: "MongoDB Essentials" },
];

// Route to render courses page
app.get("/courses", (req, res) => {
  res.render("courses", { courses });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
