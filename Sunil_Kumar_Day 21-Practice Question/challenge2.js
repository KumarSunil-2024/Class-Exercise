require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const User = require("./models/User");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.error("Connection Error:", err);
  });

// Registration Form
app.get("/", (req, res) => {
  res.send(`
    <h2>User Registration</h2>
    <form method="POST" action="/register">
      <input type="text" name="name" placeholder="Name" required />
      <br><br>
      <input type="email" name="email" placeholder="Email" required />
      <br><br>
      <button type="submit">Register</button>
    </form>
  `);
});

// Save User Data
app.post("/register", async (req, res) => {
  try {
    const { name, email } = req.body;

    const newUser = new User({
      name,
      email,
    });

    const savedUser = await newUser.save();

    console.log("User Saved Successfully:");
    console.log(savedUser);

    res.send(`Registration successful for ${name}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving user");
  }
});

// Start Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
