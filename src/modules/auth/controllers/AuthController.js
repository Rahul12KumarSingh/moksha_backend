const { ApiResponse } = require("../../../core/http/ApiResponse");

class AuthController {
  constructor({ authService }) {
    this.authService = authService;
  }

  async startGoogleAuth(req, res) {
    const authUrl = await this.authService.startGoogleAuth();

    return res.redirect(authUrl);
  }

  async handleGoogleCallback(req, res) {
    const { code } = req.query;

    const userInfo = await this.authService.handleGoogleCallback(code);

    return ApiResponse.success(res, {
      message: "Google authentication successful.",
      data: userInfo,
      meta: {
        requestId: req.requestId,
      },
    });
  }

  async me(req, res) {
    const result = await this.authService.getProfile(req.auth.sub);

    return ApiResponse.success(res, {
      message: "User profile fetched successfully.",
      data: result,
      meta: {
        requestId: req.requestId,
      },
    });
  }
}

module.exports = {
  AuthController,
};
