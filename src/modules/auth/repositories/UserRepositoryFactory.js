const { AppError } = require("../../../core/errors/AppError");
const { InMemoryUserRepository } = require("./in-memory/InMemoryUserRepository");
const { MongoUserRepository } = require("./mongo/MongoUserRepository");
const { PostgresUserRepository } = require("./pgsql/PostgresUserRepository");

class UserRepositoryFactory {
  constructor({ env, databaseManager }) {
    this.env = env;
    this.databaseManager = databaseManager;
  }

  async create() {
    switch (this.env.db.driver) {
      case "memory":
        return new InMemoryUserRepository();
      case "mongo":
        return MongoUserRepository.create({
          database: this.databaseManager.getMongoDatabase(),
          collectionName: this.env.db.collections.users,
        });
      case "pgsql":
        return PostgresUserRepository.create({
          pool: this.databaseManager.getPostgresPool(),
          tableName: this.env.db.tables.users,
        });
      default:
        throw new AppError(`Unsupported database driver: ${this.env.db.driver}`, {
          statusCode: 500,
          code: "UNSUPPORTED_DATABASE_DRIVER",
        });
    }
  }
}

module.exports = {
  UserRepositoryFactory,
};
