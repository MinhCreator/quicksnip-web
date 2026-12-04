// server.js
const app = require("./app");
const { connectDB, disconnectDB } = require("./config/database");

const server = app.listen(process.env.PORT || 3000, async () => {
  await connectDB();
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});

const gracefulShutdown = async (signal) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);

  server.close(async () => {
    await disconnectDB();
    console.log("Server closed");
    process.exit(0);
  });

  // Force shutdown after 30s
  setTimeout(() => {
    console.error("Forced shutdown after timeout");
    process.exit(1);
  }, 30000);
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));
