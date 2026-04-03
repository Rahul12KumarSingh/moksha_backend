const { OAuth2Client } = require("google-auth-library");

class OauthClientManger {
  constructor(env) {
    this.env = env;
    this.client = null;
  }

  getOauthClient() {
    if (!this.client) {
      this.client = new OAuth2Client(
        this.env.auth.googleClientId,
        this.env.auth.googleClientSecret,
        this.env.auth.googleRedirectUri,
      );
    }

    return this.client;
  }
}

module.exports = {
  OauthClientManger,
};
