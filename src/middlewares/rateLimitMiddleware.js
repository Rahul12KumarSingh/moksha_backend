const { AppError } = require("../core/errors/AppError");

class RateLimitMiddleware {
  constructor({ windowMs, maxRequests }) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
    this.requests = new Map();
  }

  handle(req, res, next) {
    void res;

    const key = req.ip || req.headers["x-forwarded-for"] || "unknown";
    const now = Date.now();
    const entry = this.requests.get(key) || { count: 0, expiresAt: now + this.windowMs };

    if (now > entry.expiresAt) {
      entry.count = 0;
      entry.expiresAt = now + this.windowMs;
    }

    entry.count += 1;
    this.requests.set(key, entry);
    this.cleanup(now);

    if (entry.count > this.maxRequests) {
      return next(
        new AppError("Too many requests. Please try again later.", {
          statusCode: 429,
          code: "RATE_LIMIT_EXCEEDED",
        }),
      );
    }

    return next();
  }

  cleanup(now) {
    for (const [key, value] of this.requests.entries()) {
      if (value.expiresAt <= now) {
        this.requests.delete(key);
      }
    }
  }
}

module.exports = {
  RateLimitMiddleware,
};
