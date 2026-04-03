const { ApiResponse } = require("../../../core/http/ApiResponse");

class HealthController {
  constructor({ env, databaseManager }) {
    this.env = env;
    this.databaseManager = databaseManager;
  }

  getStatus(req, res) {
    return ApiResponse.success(res, {
      message: "Service is healthy.",
      data: {
        service: this.env.app.name,
        environment: this.env.nodeEnv,
        databaseDriver: this.env.db.driver,
        databaseConnected: this.databaseManager.isConnected(),
        uptimeSeconds: Number(process.uptime().toFixed(2)),
        timestamp: new Date().toISOString(),
      },
      meta: {
        requestId: req.requestId,
      },
    });
  }
}

module.exports = {
  HealthController,
};
