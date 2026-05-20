import Repair from "../../models/Repair.js";
import User from "../../models/User.js";

// DELETE ALL REPAIRS (SYSTEM LEVEL)
export const deleteAllRepairs = async (req, res) => {
  try {
    const result = await Repair.deleteMany({});

    res.json({
      success: true,
      message: "All repairs deleted",
      data: {
        deletedCount: result.deletedCount
      }
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};

// PROMOTE USER TO ADMIN
export const makeAdmin = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOneAndUpdate(
      { email },
      { role: "admin" },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      message: "User promoted to admin",
      data: {
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // never expose password

    res.json({
      success: true,
      count: users.length,
      data: users
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};