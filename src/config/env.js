const dotenv = require("dotenv");

class EnvironmentConfig {
  static load() {
    dotenv.config();

    const nodeEnv = process.env.NODE_ENV;
    const dbDriver = process.env.DB_DRIVER;
    const corsOrigin = process.env.CORS_ORIGIN;

    const googleClientId = process.env.GOOGLE_CLIENT_ID;
    const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const googleRedirectUri = process.env.GOOGLE_REDIRECT_URI;

    const jwtAccessSecret = process.env.JWT_ACCESS_SECRET;
    const jwtAccessTtl = process.env.JWT_ACCESS_TTL;

    const port = Number.parseInt(process.env.PORT);
    const pgsqlSslEnabled = this.toBoolean(process.env.PGSQL_SSL_ENABLED, false);
    const pgsqlSslRejectUnauthorized = this.toBoolean(
      process.env.PGSQL_SSL_REJECT_UNAUTHORIZED,
      true,
    );

    if (!Number.isInteger(port) || port <= 0) {
      throw new Error("PORT must be a valid positive integer.");
    }

    if (!["memory", "mongo", "pgsql"].includes(dbDriver)) {
      throw new Error("DB_DRIVER must be one of 'memory', 'mongo', or 'pgsql'.");
    }

    if (dbDriver === "mongo" && !process.env.MONGO_URI) {
      throw new Error("MONGO_URI is required when DB_DRIVER=mongo.");
    }

    if (dbDriver === "pgsql" && !process.env.PGSQL_URI) {
      throw new Error("PGSQL_URI is required when DB_DRIVER=pgsql.");
    }

    return Object.freeze({
      nodeEnv,
      isProduction: nodeEnv === "production",
      port,
      app: {
        name: process.env.APP_NAME || "auth-microservice",
        corsOrigins: corsOrigin.split(",").map((origin) => origin.trim()),
      },
      db: {
        driver: dbDriver,
        pgsqlUri: process.env.PGSQL_URI || "",
        pgsqlSslEnabled,
        pgsqlSslRejectUnauthorized,
        tables: {
          users: "userinfo",
        },
      },
      auth: {
        googleClientId,
        googleClientSecret,
        googleRedirectUri,
        jwtAccessSecret,
        jwtAccessTtl
      }
    });
  }

  static toBoolean(value, defaultValue) {
    if (value === undefined) {
      return defaultValue;
    }

    return String(value).trim().toLowerCase() === "true";
  }
}

module.exports = {
  EnvironmentConfig,
};
