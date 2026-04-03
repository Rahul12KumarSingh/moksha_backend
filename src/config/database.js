const { MongoClient } = require("mongodb");
const { Pool } = require("pg");

class DatabaseManager {
  constructor(env) {
    this.env = env;
    this.mongoClient = null;
    this.mongoDatabase = null;
    this.pgPool = null;
  }

  async connect() {
    switch (this.env.db.driver) {
      case "memory":
        return null;
      case "mongo":
        return this.connectMongo();
      case "pgsql":
        return this.connectPostgres();
      default:
        throw new Error(`Unsupported database driver: ${this.env.db.driver}`);
    }
  }

  async connectMongo() {
    this.mongoClient = new MongoClient(this.env.db.mongoUri, {
      maxPoolSize: 20,
      minPoolSize: 2,
      retryWrites: true,
      serverSelectionTimeoutMS: 5000,
    });

    await this.mongoClient.connect();
    this.mongoDatabase = this.mongoClient.db(this.env.db.mongoDbName);

    return this.mongoDatabase;
  }

  async connectPostgres() {
    this.pgPool = new Pool({
      connectionString: this.env.db.pgsqlUri,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
      ssl: this.env.db.pgsqlSslEnabled
        ? {
            rejectUnauthorized: this.env.db.pgsqlSslRejectUnauthorized,
          }
        : false,
    });

    await this.pgPool.query("SELECT 1");

    return this.pgPool;
  }

  getMongoDatabase() {
    return this.mongoDatabase;
  }

  getPostgresPool() {
    return this.pgPool;
  }

  isConnected() {
    switch (this.env.db.driver) {
      case "memory":
        return true;
      case "mongo":
        return Boolean(this.mongoDatabase);
      case "pgsql":
        return Boolean(this.pgPool);
      default:
        return false;
    }
  }

  async close() {
    if (this.mongoClient) {
      await this.mongoClient.close();
    }

    if (this.pgPool) {
      await this.pgPool.end();
    }
  }
}

module.exports = {
  DatabaseManager,
};
