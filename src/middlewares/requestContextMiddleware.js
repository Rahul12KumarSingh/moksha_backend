const { randomUUID } = require("crypto");

class RequestContextMiddleware {
  static handle(req, res, next) {
    req.requestId = randomUUID();
    res.setHeader("x-request-id", req.requestId);
    next();
  }
}

module.exports = {
  RequestContextMiddleware,
};
