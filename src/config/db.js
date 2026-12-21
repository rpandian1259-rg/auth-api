const mongoose = require("mongoose");

// Open the MongoDB connection using the URI stored in the environment.
// This function is called before the HTTP server starts.
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
