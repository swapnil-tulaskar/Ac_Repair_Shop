import Repair from "../models/Repair.js";
import mongoose from "mongoose";
import { autoAssignTechnician } from "../services/assignment.service.js";

// CREATE REPAIR
export const createRepair = async (req, res) => {
  try {
    console.log("createRepair called");
    console.log("User:", req.user);
    console.log("Body:", req.body);

    const repair = await Repair.create({
      ...req.body,
      userId: req.user.id,
      status: "pending"
    });

    // Try to auto-assign technician
    try {
      const assignedRepair = await autoAssignTechnician(repair._id);
      await assignedRepair.populate("technicianId", "name email specialization");
      
      res.json({ 
        success: true, 
        data: assignedRepair,
        message: "Repair created and technician assigned automatically"
      });
    } catch (assignError) {
      res.json({ 
        success: true, 
        data: repair,
        message: "Repair created successfully. Technician will be assigned later."
      });
    }

  } catch (err) {
    console.error("Error in createRepair:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET MY REPAIRS
export const getRepairs = async (req, res) => {
  try {
    const repairs = await Repair.find({ userId: req.user.id })
      .populate("technicianId", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, data: repairs });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE REPAIR
export const deleteRepair = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid ID" });
    }

    const repair = await Repair.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!repair) {
      return res.status(404).json({ success: false, message: "Repair not found" });
    }

    res.json({ success: true, message: "Repair deleted successfully" });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE REPAIR STATUS (ADMIN ONLY)
export const updateRepairStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ["pending", "assigned", "in-progress", "completed"];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    const repair = await Repair.findById(id);

    if (!repair) {
      return res.status(404).json({
        success: false,
        message: "Repair not found"
      });
    }

    repair.status = status;
    if (status === "completed") {
      repair.completedAt = new Date();
    }
    await repair.save();

    res.json({
      success: true,
      data: repair
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};