const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

let users = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("createSession", () => {
    const sessionId = Math.random().toString(36).substring(2, 7);
    socket.join(sessionId);
    users[sessionId] = [];
    socket.emit("sessionCreated", sessionId);
  });

  socket.on("joinSession", (sessionId) => {
    socket.join(sessionId);
    users[sessionId].push(socket.id);
    io.to(sessionId).emit("userJoined", users[sessionId]);
  });

  socket.on("sendQuestion", ({ sessionId, question }) => {
    io.to(sessionId).emit("receiveQuestion", question);
  });

  socket.on("submitAnswer", ({ sessionId, answer }) => {
    io.to(sessionId).emit("receiveAnswer", answer);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => console.log("Server running on port 5000"));
