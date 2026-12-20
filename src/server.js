const express = require("express");
const app = express();
const connectDB = require("./config/db")
const dotenv = require("dotenv");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const moderatorRoutes = require("./routes/moderatorRoutes");

dotenv.config();
const PORT = 5000;

//middleware
app.use(express.json());
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/moderator", moderatorRoutes)

//start server

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on ${PORT}`);
        })
    } catch (error) {
        console.log("Server startup failed:", error.message)
    }
}
startServer();