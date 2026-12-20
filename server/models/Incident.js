
const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: [3, "Title must be at least 3 characters"],
      trim: true
    },

    description: {
      type: String,
      required: [true, "Description is required"]
    },

    service: {
      type: String,
      required: [true, "Service is required"]
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Low"
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved", "Closed"],
      default: "Open"
    }
  },
  {
    timestamps: true
  }
);

const Incident = mongoose.model("Incident", incidentSchema);

module.exports = Incident;
