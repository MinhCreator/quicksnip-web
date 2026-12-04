// jobs/cleanup.js
const cron = require("node-cron");
const User = require("../models/User");

// Run every day at midnight
cron.schedule("0 0 * * *", async () => {
  try {
    const result = await User.deleteMany({
      isActive: false,
      updatedAt: { $lt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) }, // 90 days
    });
    console.log(`Cleaned up ${result.deletedCount} inactive users`);
  } catch (err) {
    console.error("Cron job failed:", err);
  }
});
