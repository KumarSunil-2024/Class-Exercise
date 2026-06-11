const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("User Connected");

  socket.on("chatMessage", (message) => {
    console.log("Message:", message);

    io.emit("chatMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server Running on Port 3000");
});
