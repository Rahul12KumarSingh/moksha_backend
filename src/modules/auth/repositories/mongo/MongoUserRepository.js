const { UserRepository } = require("../contracts/UserRepository");

class MongoUserRepository extends UserRepository {
  constructor({ collection }) {
    super();
    this.collection = collection;
  }

  // static async create({ database, collectionName }) {
  //   const collection = database.collection(collectionName);
  //   await collection.createIndex({ email: 1 }, { unique: true });

  //   return new MongoUserRepository({ collection });
  // }

  // async create(user) {
  //   const document = this.toDocument(user);
  //   await this.collection.insertOne(document);

  //   return this.toDomain(document);
  // }

  // async findByEmail(email) {
  //   const document = await this.collection.findOne({
  //     email: email.trim().toLowerCase(),
  //   });

  //   return document ? this.toDomain(document) : null;
  // }

  // async findById(id) {
  //   const document = await this.collection.findOne({ id });
  //   return document ? this.toDomain(document) : null;
  // }

  // toDocument(user) {
  //   return {
  //     id: user.id,
  //     email: user.email,
  //     name: user.name,
  //     passwordHash: user.passwordHash,
  //     createdAt: user.createdAt,
  //     updatedAt: user.updatedAt,
  //   };
  // }

  // toDomain(document) {
  //   return {
  //     id: document.id,
  //     email: document.email,
  //     name: document.name,
  //     passwordHash: document.passwordHash,
  //     createdAt: new Date(document.createdAt),
  //     updatedAt: new Date(document.updatedAt),
  //   };
  // }
}

module.exports = {
  MongoUserRepository,
};
