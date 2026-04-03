const { AppError } = require("./AppError");

class ValidationError extends AppError {
  constructor(message = "Request validation failed.", details = []) {
    super(message, {
      statusCode: 400,
      code: "VALIDATION_ERROR",
      details,
    });
  }
}

module.exports = {
  ValidationError,
};
