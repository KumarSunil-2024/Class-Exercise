const express = require("express");
const logger = require("./middleware/Logger");

const app = express();

// Global Middleware
app.use(logger);

app.get("/courses", (req, res) => {
  res.send("Courses fetched successfully");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
