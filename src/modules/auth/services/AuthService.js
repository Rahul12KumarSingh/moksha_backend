const { AuthenticationError } = require("../../../core/errors/AuthenticationError");
const { NotFoundError } = require("../../../core/errors/NotFoundError");
const { User } = require("../domain/User");

class AuthService {
  constructor({ userRepository, tokenService, authClientManager }) {
    this.userRepository = userRepository;
    this.tokenService = tokenService;
    this.authClientManager = authClientManager;
  }

  async startGoogleAuth() {
    const oauthClient = this.authClientManager.getOauthClient();

    return oauthClient.generateAuthUrl({
      access_type: "offline",
      scope: ["openid", "email", "profile"],
    });
  }

  async handleGoogleCallback(code) {
    const oauthClient = this.authClientManager.getOauthClient();
    const { tokens } = await oauthClient.getToken(code);

    const ticket = await oauthClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: this.authClientManager.env.auth.googleClientId,
    });

    const payload = ticket.getPayload();
    let user = await this.userRepository.findByEmail(payload.email);

    if (!user) {
      const timestamp = new Date();
      user = await this.userRepository.create({
        name: payload.name,
        email: payload.email,
        profileImageUrl: payload.picture || null,
        idToken: tokens.id_token || null,
        accessToken: tokens.access_token || null,
        refreshToken: tokens.refresh_token || null,
        createdAt: timestamp,
        updatedAt: timestamp,
      });

      if (!user) {
        throw new AuthenticationError("Failed to create user due to internal database error.");
      }
    } else {
      //update the tokens...
      user = await this.userRepository.updateTokens(user.userid, {
        idToken: tokens.id_token || null,
        accessToken: tokens.access_token || null,
        refreshToken: tokens.refresh_token || null,
        updatedAt: new Date(),
      })
    }

    const jwtTokens = this.tokenService.generateTokens({
      userId: user.id,
      email: user.email,
    });

    return {
      user: User.toPublic(user),
      tokens: jwtTokens,
    };
  }

  async getProfile(userId) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError("User not found.");
    }

    return {
      user: User.toPublic(user),
    };
  }
}

module.exports = {
  AuthService,
};
