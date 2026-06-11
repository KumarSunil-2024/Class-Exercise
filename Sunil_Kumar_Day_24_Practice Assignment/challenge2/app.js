const express = require("express");

const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Alice" },
];

app.get("/api/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/api/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json(user);
});

module.exports = app;
