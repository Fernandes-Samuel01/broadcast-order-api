const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./src/config/db");
const Driver = require("./src/models/Driver");
const orderRoutes = require("./src/routes/orderRoutes");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api", orderRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend server is running 🚀");
});

// Start server correctly
const startServer = async () => {
  try {
    // 1. Connect DB
    await connectDB();

    // 2. Insert dummy drivers (only once)
    const count = await Driver.countDocuments();
    if (count === 0) {
      await Driver.insertMany([
        {
          name: "Rahul",
          phoneNumber: "+919999999999",
          zipCodes: [560068, 560067],
        },
        {
          name: "Amit",
          phoneNumber: "+918888888888",
          zipCodes: [560100, 560066],
        },
      ]);
      console.log("Dummy drivers added");
    }

    // 3. Start server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server failed to start ❌", error.message);
  }
};

startServer();
