const { NotFoundError } = require("../core/errors/NotFoundError");

class NotFoundMiddleware {
  static handle(req, res, next) {
    void res;
    next(new NotFoundError(`Route ${req.originalUrl} was not found.`));
  }
}

module.exports = {
  NotFoundMiddleware,
};
