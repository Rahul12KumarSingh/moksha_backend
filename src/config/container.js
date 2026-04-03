const { AuthMiddleware } = require("../middlewares/authMiddleware");
const { HealthController } = require("../modules/health/controllers/HealthController");
const { AuthController } = require("../modules/auth/controllers/AuthController");
const { UserRepositoryFactory } = require("../modules/auth/repositories/UserRepositoryFactory");
const { AuthService } = require("../modules/auth/services/AuthService");
const { TokenService } = require("../modules/auth/services/TokenService");
const { OauthClientManger } = require("./oauthClient");

class ApplicationContainer {
  constructor({ env, databaseManager }) {
    this.env = env;
    this.databaseManager = databaseManager;
  }

  async build() {
    const userRepository = await new UserRepositoryFactory({
      env: this.env,
      databaseManager: this.databaseManager,
    }).create();

    const authClientManager = new OauthClientManger(this.env);

    const tokenService = new TokenService({
      jwtAccessSecret: this.env.auth.jwtAccessSecret,
      jwtAccessTtl: this.env.auth.jwtAccessTtl,
    });

    const authService = new AuthService({
      userRepository,
      tokenService,
      authClientManager,
    });

    return {
      authController: new AuthController({ authService }),
      authMiddleware: new AuthMiddleware({ tokenService }),
      healthController: new HealthController({
        env: this.env,
        databaseManager: this.databaseManager,
      }),
    };
  }
}

module.exports = {
  ApplicationContainer,
};
