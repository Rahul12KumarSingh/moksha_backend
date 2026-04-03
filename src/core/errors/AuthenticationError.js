const { AppError } = require("./AppError");

class AuthenticationError extends AppError {
  constructor(message = "Authentication failed.") {
    super(message, {
      statusCode: 401,
      code: "AUTHENTICATION_ERROR",
    });
  }
}

module.exports = {
  AuthenticationError,
};
