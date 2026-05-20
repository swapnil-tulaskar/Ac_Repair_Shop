import { logger } from "../utils/logger.js";

export const validate = (schema) => (req, res, next) => {
  try {
    const result = schema.parse(req.body);

    req.body = result;

    logger.debug("VALIDATION PASSED");

    next();

  } catch (err) {
    logger.error("VALIDATION FAILED");

    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: err?.errors?.map(e => ({
        field: e.path?.join("."),
        message: e.message
      })) || [err.message]
    });
  }
};