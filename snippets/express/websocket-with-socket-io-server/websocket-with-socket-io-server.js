// server.js
const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.ALLOWED_ORIGINS?.split(",") },
});

io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    next();
  } catch {
    next(new Error("Authentication failed"));
  }
});

io.on("connection", (socket) => {
  console.log(`User ${socket.userId} connected`);

  socket.join(`user:${socket.userId}`);

  socket.on("join:room", (roomId) => {
    socket.join(roomId);
  });

  socket.on("message:send", (data) => {
    io.to(data.roomId).emit("message:new", {
      userId: socket.userId,
      text: data.text,
      timestamp: new Date(),
    });
  });

  socket.on("disconnect", () => {
    console.log(`User ${socket.userId} disconnected`);
  });
});

server.listen(process.env.PORT || 3000);
