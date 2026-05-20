import { logger } from "../utils/logger.js";

export const adminOnly = (req, res, next) => {
  logger.debug(`ADMIN CHECK USER: ${JSON.stringify(req.user)}`);

  if (!req.user) {
    logger.error("ADMIN BLOCKED: No user in request");

    return res.status(401).json({
      success: false,
      message: "Unauthorized: Login required"
    });
  }

  if (req.user.role !== "admin") {
    logger.error(`ADMIN BLOCKED: role=${req.user.role}`);

    return res.status(403).json({
      success: false,
      message: "Access denied: Admin only. This area is only for administrators."
    });
  }

  logger.debug("ADMIN ACCESS GRANTED");

  next();
};