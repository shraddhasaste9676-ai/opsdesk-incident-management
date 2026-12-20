
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const incidentRoutes = require("./routes/incidentRoutes");
const errorHandler = require("./middleware/errorHandler");

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root API route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "OpsDesk API is running!"
  });
});

// Incident API routes
app.use("/api/incidents", incidentRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

// Server port
const PORT = process.env.PORT || 5000;

// Start server and connect MongoDB
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();