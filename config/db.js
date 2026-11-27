const mongoose = require("mongoose");

module.exports = async function connectDB() {
  const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;
  if (!mongoUri) throw new Error("MONGO_URI is missing in .env");
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected successfully");
};
