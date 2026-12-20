const Incident = require("../models/Incident");

// Create incident
const createIncident = async (req, res, next) => {
  try {
    const {
      title,
      description,
      service,
      severity,
      status
    } = req.body;

    const incident = await Incident.create({
      title,
      description,
      service,
      severity,
      status
    });

    res.status(201).json({
      success: true,
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// Get all incidents with filters
const getIncidents = async (req, res, next) => {
  try {
    const allowedSeverities = [
      "Low",
      "Medium",
      "High",
      "Critical"
    ];

    const allowedStatuses = [
      "Open",
      "In Progress",
      "Resolved",
      "Closed"
    ];

    const { severity, status } = req.query;

    if (
      severity &&
      !allowedSeverities.includes(severity)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid severity filter"
      });
    }

    if (
      status &&
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid status filter"
      });
    }

    const filter = {};

    if (severity) filter.severity = severity;
    if (status) filter.status = status;

    const incidents = await Incident.find(filter).sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents
    });
  } catch (error) {
    next(error);
  }
};

// Get single incident
const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// Update incident
const updateIncident = async (req, res, next) => {
    try {
    const allowedFields = [
      "title",
      "description",
      "service",
      "severity",
      "status"
    ];

    const updates = Object.fromEntries(
      Object.entries(req.body).filter(
        ([key]) => allowedFields.includes(key)
      )
    );

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided"
      });
    }

    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident updated successfully",
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// Delete incident
const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(
      req.params.id
    );

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

// Get independent dashboard statistics
const getIncidentStats = async (req, res, next) => {
  try {
    const [
      total,
      open,
      inProgress,
      resolved,
      critical
    ] = await Promise.all([
      Incident.countDocuments(),
      Incident.countDocuments({ status: "Open" }),
      Incident.countDocuments({ status: "In Progress" }),
      Incident.countDocuments({ status: "Resolved" }),
      Incident.countDocuments({ severity: "Critical" })
    ]);

    res.status(200).json({
      success: true,
      data: {
        total,
        open,
        inProgress,
        resolved,
        critical
      }
    });
  } catch (error) {
    next(error);
  }
};

// Export all controller functions
module.exports = {
  getIncidents,
  getIncidentById,
  createIncident,
  updateIncident,
  deleteIncident,
  getIncidentStats
};
