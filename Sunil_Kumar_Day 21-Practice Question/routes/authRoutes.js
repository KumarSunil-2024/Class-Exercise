const express = require("express");
const passport = require("passport");
const bcrypt = require("bcrypt");

const User = require("../models/User");
const { isAuthenticated, isAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", (req, res) => {
  res.send(`
    <h2>Register</h2>

    <form action="/register" method="POST">
      <input type="text" name="username" placeholder="Username" required />
      <br><br>

      <input type="password" name="password" placeholder="Password" required />
      <br><br>

      <select name="role">
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <br><br>

      <button type="submit">Register</button>
    </form>

    <hr>

    <h2>Login</h2>

    <form action="/login" method="POST">
      <input type="text" name="username" placeholder="Username" required />
      <br><br>

      <input type="password" name="password" placeholder="Password" required />
      <br><br>

      <button type="submit">Login</button>
    </form>
  `);
});

router.post("/register", async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      password: hashedPassword,
      role,
    });

    await user.save();

    console.log("User Saved:", user);

    res.send("Registration Successful");
  } catch (error) {
    console.log(error);
    res.send("Registration Failed");
  }
});

router.post("/login", passport.authenticate("local"), (req, res) => {
  res.send("Login Successful");
});

router.get("/admin", isAuthenticated, isAdmin, (req, res) => {
  res.send("Welcome, Admin!");
});

module.exports = router;
