const { ConflictError } = require("../../../../core/errors/ConflictError");
const { UserRepository } = require("../contracts/UserRepository");

class PostgresUserRepository extends UserRepository {
  constructor({ pool, tableName }) {
    super();
    this.pool = pool;
    this.tableName = tableName;
    this.qualifiedTableName = `"${tableName}"`;
  }

  static async create({ pool, tableName }) {
    const repository = new PostgresUserRepository({ pool, tableName });
    await repository.initialize();
    return repository;
  }

  async initialize() {
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS ${this.qualifiedTableName} (
        userid SERIAL PRIMARY KEY,
        name TEXT,
        email TEXT UNIQUE NOT NULL,
        idtoken TEXT,
        access_token TEXT,
        refresh_token TEXT,
        profile_image_url TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
  }

  async create(user) {
    const query = `
      INSERT INTO ${this.qualifiedTableName} (
        name,
        email,
        idtoken,
        access_token,
        refresh_token,
        profile_image_url,
        created_at,
        updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING userid, name, email, idtoken, access_token, refresh_token, profile_image_url, created_at, updated_at
    `;
    const values = [
      user.name,
      user.email.trim().toLowerCase(),
      user.idToken || null,
      user.accessToken || null,
      user.refreshToken || null,
      user.profileImageUrl || null,
      user.createdAt,
      user.updatedAt,
    ];

    try {
      const result = await this.pool.query(query, values);
      return result.row[0];
    } catch (error) {
      if (error.code === "23505") {
        throw new ConflictError("A user with this email already exists.");
      }
      throw error;
    }
  }
  
  async updateTokens(userId, { idToken, accessToken, refreshToken, updatedAt }) {
    const query = `
      UPDATE ${this.qualifiedTableName}
      SET idtoken = $1, access_token = $2, refresh_token = $3, updated_at = $4
      WHERE userid = $5
      RETURNING userid, name, email, idtoken, access_token, refresh_token, profile_image_url, created_at, updated_at
    `;
    const values = [idToken, accessToken, refreshToken, updatedAt, userId];

    const result = await this.pool.query(query, values);
    return result.rows[0];
  }

  async findByEmail(email) {
    const result = await this.pool.query(
      `
        SELECT userid, name, email, idtoken, access_token, refresh_token, profile_image_url, created_at, updated_at
        FROM ${this.qualifiedTableName}
        WHERE email = $1
        LIMIT 1
      `,
      [email.trim().toLowerCase()],
    );

    return result.rows[0];
  }

  async findById(id) {
    const result = await this.pool.query(
      `
        SELECT userid, name, email, idtoken, access_token, refresh_token, profile_image_url, created_at, updated_at
        FROM ${this.qualifiedTableName}
        WHERE userid = $1
        LIMIT 1
      `,
      [id],
    );

    return result.rows[0];
  }
}

module.exports = {
  PostgresUserRepository,
};
