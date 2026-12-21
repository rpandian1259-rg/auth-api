// Load .env before any code tries to read MONGO_URI or JWT_SECRET.
require("dotenv").config();
const express = require("express");
const app = express();

const connectDB = require("./config/db");

const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const moderatorRoutes = require("./routes/moderatorRoutes");
const authRoutes = require("./routes/authRoutes");


// Use the port from .env, or use 5000 when no port is configured.
const PORT = process.env.PORT || 5000;

// Parse JSON request bodies so controllers can use req.body.
app.use(express.json());

// The route files add their own final path after these prefixes.
// Example: /api/auth + /login = POST /api/auth/login.
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/moderator", moderatorRoutes);
app.use("/api/auth", authRoutes);

// Connect to MongoDB first, then start accepting requests.
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.log("Server startup failed:", error.message);
  }
};
startServer();
