const { ValidationError } = require("../core/errors/ValidationError");

class ValidateMiddleware {
  static using(validator) {
    return (req, res, next) => {
      void res;
      const errors = validator(req);

      if (errors.length > 0) {
        return next(new ValidationError("Request validation failed.", errors));
      }

      return next();
    };
  }
}

module.exports = {
  ValidateMiddleware,
};
