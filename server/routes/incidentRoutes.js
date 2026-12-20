const express = require("express");

const router = express.Router();

const {
  getIncidents,
  getIncidentById,
  createIncident,
  updateIncident,
  deleteIncident,
  getIncidentStats
} = require("../controllers/incidentController");

// Get dashboard statistics
router.get("/stats", getIncidentStats);

// Get all incidents and create incident
router.route("/")
  .get(getIncidents)
  .post(createIncident);

// Get, update and delete individual incidents
// Keep this route AFTER /stats
router.route("/:id")
  .get(getIncidentById)
  .put(updateIncident)
  .delete(deleteIncident);

module.exports = router;
