class UserRepository {
  async create(user) {
    void user;
    throw new Error("UserRepository#create must be implemented.");
  }

  async findByEmail(email) {
    void email;
    throw new Error("UserRepository#findByEmail must be implemented.");
  }

  async findById(id) {
    void id;
    throw new Error("UserRepository#findById must be implemented.");
  }
}

module.exports = {
  UserRepository,
};
