require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");

const urlRoutes = require("./routes/urlRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());
app.use(cors());

// Database connection & sync
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL Connected successfully.");
    // Automatically updates the table schema based on models
    await sequelize.sync({ alter: true }); 
    console.log("MySQL Database & tables synced.");
  } catch (error) {
    console.log(`Unable to connect to MySQL: ${error.message}`);
  }
};
connectDB();

app.use("/api/auth", authRoutes);
app.use("/", urlRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
