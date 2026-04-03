const { AppError } = require("../core/errors/AppError");

class ErrorHandlerMiddleware {
  static handle(error, req, res, next) {
    void next;

    const normalizedError =
      error instanceof AppError
        ? error
        : new AppError("An unexpected error occurred.", {
            statusCode: 500,
            code: "INTERNAL_SERVER_ERROR",
            isOperational: false,
          });

    if (normalizedError.statusCode >= 500) {
      console.error("Unhandled error:", error);
    }

    return res.status(normalizedError.statusCode).json({
      success: false,
      message: normalizedError.message,
      error: {
        code: normalizedError.code,
        details: normalizedError.details,
        requestId: req.requestId,
      },
      stack: process.env.NODE_ENV === "production" ? undefined : error.stack,
    });
  }
}

module.exports = {
  ErrorHandlerMiddleware,
};
