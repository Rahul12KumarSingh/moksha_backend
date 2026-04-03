
class User {
  static toPublic(user) {
    return {
      id: user.userid,
      email: user.email,
      name: user.name,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
    };
  }
}

module.exports = {
  User,
};
