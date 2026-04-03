const jwt = require("jsonwebtoken");

class TokenService {
  constructor({ jwtAccessSecret, jwtAccessTtl }) {
    this.jwtAccessSecret = jwtAccessSecret;
    this.jwtAccessTtl = jwtAccessTtl;
  }

  generateTokens(payload) {
    return {
      accessToken: jwt.sign(payload, this.jwtAccessSecret, {
        expiresIn: this.jwtAccessTtl,
      }),
    };
  }

  verifyAccessToken(accessToken) {
    return jwt.verify(accessToken, this.jwtAccessSecret);
  }
}

module.exports = {
  TokenService,
};
