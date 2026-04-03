const { Router } = require("express");

class HealthRoutes {
  constructor({ healthController }) {
    this.healthController = healthController;
  }

  register(parentRouter) {
    const router = Router();

    router.get("/health", this.healthController.getStatus.bind(this.healthController));

    parentRouter.use(router);
  }
}

module.exports = {
  HealthRoutes,
};
