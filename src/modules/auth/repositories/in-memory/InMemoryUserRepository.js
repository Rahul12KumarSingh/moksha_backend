const { UserRepository } = require("../contracts/UserRepository");

class InMemoryUserRepository extends UserRepository {
  constructor() {
    super();
    this.usersById = new Map();
    this.userIdsByEmail = new Map();
  }

  async create(user) {
    const record = this.clone(user);
    this.usersById.set(record.id, record);
    this.userIdsByEmail.set(record.email, record.id);

    return this.clone(record);
  }

  async findByEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();
    const userId = this.userIdsByEmail.get(normalizedEmail);

    if (!userId) {
      return null;
    }

    return this.findById(userId);
  }

  async findById(id) {
    const record = this.usersById.get(id);
    return record ? this.clone(record) : null;
  }

  clone(user) {
    return {
      ...user,
      createdAt: new Date(user.createdAt),
      updatedAt: new Date(user.updatedAt),
    };
  }
}

module.exports = {
  InMemoryUserRepository,
};
