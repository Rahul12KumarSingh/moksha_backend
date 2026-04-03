const cors = require("cors");
const express = require("express");
const helmet = require("helmet");

const { ApplicationContainer } = require("./config/container");
const { DatabaseManager } = require("./config/database");
const { ErrorHandlerMiddleware } = require("./middlewares/errorHandler");
const { NotFoundMiddleware } = require("./middlewares/notFoundHandler");
const { RequestContextMiddleware } = require("./middlewares/requestContextMiddleware");
const { AuthRoutes } = require("./modules/auth/routes/AuthRoutes");
const { HealthRoutes } = require("./modules/health/routes/HealthRoutes");

class Application {
  constructor({ env }) {
    this.env = env;
    this.expressApp = express();
    this.databaseManager = new DatabaseManager(env);
  }

  async initialize() {
    await this.databaseManager.connect();
    const container = await new ApplicationContainer({
      env: this.env,
      databaseManager: this.databaseManager,
    }).build();

    this.registerGlobalMiddleware();
    this.registerRoutes(container);
    this.registerErrorMiddleware();

    return this.expressApp;
  }

  registerGlobalMiddleware() {
    this.expressApp.set("trust proxy", 1);
    this.expressApp.disable("x-powered-by");
    this.expressApp.use(helmet());
    this.expressApp.use(cors(this.buildCorsOptions()));
    this.expressApp.use(RequestContextMiddleware.handle);
    this.expressApp.use(express.json({ limit: "16kb" }));
    this.expressApp.use(express.urlencoded({ extended: false, limit: "16kb" }));
  }

  buildCorsOptions() {
    const allowedOrigins = this.env.app.corsOrigins;

    if (allowedOrigins.includes("*")) {
      return { origin: true, credentials: true };
    }

    return {
      credentials: true,
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }

        return callback(new Error("CORS origin is not allowed."));
      },
    };
  }

  registerRoutes(container) {
    const apiRouter = express.Router();

    new HealthRoutes({ healthController: container.healthController }).register(apiRouter);
    new AuthRoutes({
      authController: container.authController,
      authMiddleware: container.authMiddleware,
    }).register(apiRouter);

    this.expressApp.use("/api/v1", apiRouter);
  }

  registerErrorMiddleware() {
    this.expressApp.use(NotFoundMiddleware.handle);
    this.expressApp.use(ErrorHandlerMiddleware.handle);
  }

  async close() {
    await this.databaseManager.close();
  }
}

module.exports = {
  Application,
};
