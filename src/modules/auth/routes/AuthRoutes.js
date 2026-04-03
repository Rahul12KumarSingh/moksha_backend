const { Router } = require("express");

const { AsyncHandler } = require("../../../core/utils/AsyncHandler");

class AuthRoutes {
  constructor({ authController, authMiddleware }) {
    this.authController = authController;
    this.authMiddleware = authMiddleware;
  }

  register(parentRouter) {
    const router = Router();

    router.get(
      "/auth/google",
      AsyncHandler.wrap(this.authController.startGoogleAuth.bind(this.authController))
    )

    router.get(
      "/auth/google/callback",
      AsyncHandler.wrap(this.authController.handleGoogleCallback.bind(this.authController))
    );

    router.get(
      "/auth/me",
      this.authMiddleware.handle.bind(this.authMiddleware),
      AsyncHandler.wrap(this.authController.me.bind(this.authController)),
    );

    parentRouter.use(router);
  }
}

module.exports = {
  AuthRoutes,
};
