require("dotenv").config();
const mongoose = require("mongoose");

mongoose.connect(
  process.env.MONGO_URI)
  .then(() => console.log("Successfully connected to MOngoDB!"))
  .catch((err) => console.error("connection error", err));

module.exports = mongoose.connection;
