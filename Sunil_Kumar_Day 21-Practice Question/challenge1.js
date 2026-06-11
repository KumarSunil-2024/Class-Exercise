const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send(`
    <h2>Registration Form</h2>
    <form action="/register" method="POST">
      <input type="text" name="name" placeholder="Enter Name" required />
      <input type="email" name="email" placeholder="Enter Email" required />
      <button type="submit">Register</button>
    </form>
  `);
});

app.post("/register", (req, res) => {
  const { name } = req.body;

  res.send(`Registration successful for ${name}`);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
