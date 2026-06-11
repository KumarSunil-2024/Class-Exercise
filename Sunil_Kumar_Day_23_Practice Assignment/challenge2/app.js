const express = require("express");
const path = require("path");

const app = express();

app.use("/materials", express.static(path.join(__dirname, "uploads")));

console.log("Serving files from:", path.join(__dirname, "uploads"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
