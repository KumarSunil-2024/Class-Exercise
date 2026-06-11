const express = require("express");

const app = express();

app.get("/status", (req, res) => {
    res.send("App is live");
});

module.exports = app;