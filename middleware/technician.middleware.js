export const technicianOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Login required"
    });
  }

  if (req.user.role !== "technician") {
    return res.status(403).json({
      success: false,
      message: "Access denied: Technician only"
    });
  }

  next();
};