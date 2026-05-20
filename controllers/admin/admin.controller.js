import Repair from "../../models/Repair.js";
import User from "../../models/User.js";

// ==================== ADMIN: VIEW ALL USERS =================
export const getAllUsers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const keyword = req.query.search
      ? { email: { $regex: req.query.search, $options: "i" } }
      : {};

    const users = await User.find(keyword)
      .select("name email role phone isActive")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const formattedUsers = users.map(user => ({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      isActive: user.isActive
    }));

    res.json({
      success: true,
      page,
      count: formattedUsers.length,
      data: formattedUsers
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// ==================== ADMIN: VIEW ALL REPAIRS =================
export const getAllRepairs = async (req, res) => {
  try {
    const { status, technicianId } = req.query;
    
    let filter = {};
    if (status) filter.status = status;
    if (technicianId) filter.technicianId = technicianId;

    const repairs = await Repair.find(filter)
      .populate("userId", "name email phone")
      .populate("technicianId", "name email specialization")
      .sort({ createdAt: -1 });

    const stats = {
      total: repairs.length,
      pending: repairs.filter(r => r.status === "pending").length,
      assigned: repairs.filter(r => r.status === "assigned").length,
      inProgress: repairs.filter(r => r.status === "in-progress").length,
      completed: repairs.filter(r => r.status === "completed").length
    };

    res.json({
      success: true,
      stats,
      count: repairs.length,
      data: repairs
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// ==================== ADMIN: UPDATE USER ROLE =================
export const updateUserRole = async (req, res) => {
  try {
    const { userId, role } = req.body;

    if (!userId || !role) {
      return res.status(400).json({
        success: false,
        message: "userId and role are required"
      });
    }

    const allowedRoles = ["user", "admin", "technician"];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role"
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.json({
      success: true,
      message: `User role updated to ${role}`,
      data: user
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// ==================== ADMIN: DELETE USER =================
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.json({
      success: true,
      message: "User deleted successfully",
      data: {
        id: user._id,
        email: user.email
      }
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// ==================== ADMIN: MANUALLY ASSIGN TECHNICIAN =================
export const assignTechnician = async (req, res) => {
  try {
    const { repairId, technicianId } = req.body;

    const technician = await User.findOne({ _id: technicianId, role: "technician" });
    if (!technician) {
      return res.status(404).json({
        success: false,
        message: "Technician not found"
      });
    }

    const repair = await Repair.findById(repairId);
    if (!repair) {
      return res.status(404).json({
        success: false,
        message: "Repair not found"
      });
    }

    // Remove from previous technician
    if (repair.technicianId) {
      await User.findByIdAndUpdate(repair.technicianId, {
        $pull: { assignedJobs: repairId }
      });
    }

    // Assign new technician
    repair.technicianId = technicianId;
    repair.status = "assigned";
    repair.assignedAt = new Date();
    await repair.save();

    await User.findByIdAndUpdate(technicianId, {
      $push: { assignedJobs: repairId }
    });

    res.json({
      success: true,
      message: "Technician assigned successfully",
      data: repair
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ==================== ADMIN: DELETE ALL REPAIRS =================
export const deleteAllRepairs = async (req, res) => {
  try {
    const result = await Repair.deleteMany({});

    return res.json({
      success: true,
      message: "All repairs deleted",
      data: {
        deletedCount: result.deletedCount
      }
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};

// ==================== ADMIN: DASHBOARD STATS =================
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalTechnicians = await User.countDocuments({ role: "technician", isActive: true });
    const totalRepairs = await Repair.countDocuments();
    const completedRepairs = await Repair.countDocuments({ status: "completed" });
    const pendingRepairs = await Repair.countDocuments({ status: "pending" });

    res.json({
      success: true,
      data: {
        users: { total: totalUsers },
        technicians: { total: totalTechnicians },
        repairs: {
          total: totalRepairs,
          completed: completedRepairs,
          pending: pendingRepairs,
          completionRate: totalRepairs ? ((completedRepairs / totalRepairs) * 100).toFixed(2) : 0
        }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};