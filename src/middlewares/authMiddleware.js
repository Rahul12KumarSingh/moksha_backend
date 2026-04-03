const { AuthenticationError } = require("../core/errors/AuthenticationError");

class AuthMiddleware {
  constructor({ tokenService }) {
    this.tokenService = tokenService;
  }

  handle(req, res, next) {
    const authorizationHeader = req.headers.authorization || "";

    if (!authorizationHeader.startsWith("Bearer ")) {
      return next(new AuthenticationError("Missing or invalid bearer token."));
    }

    const accessToken = authorizationHeader.slice("Bearer ".length).trim();

    try {
      req.auth = this.tokenService.verifyAccessToken(accessToken);
      return next();
    } catch (error) {
      return next(new AuthenticationError("Invalid or expired access token."));
    }
  }
}

module.exports = {
  AuthMiddleware,
};
