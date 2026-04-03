class AsyncHandler {
  static wrap(handler) {
    return (req, res, next) => {
      Promise.resolve(handler(req, res, next)).catch(next);
    };
  }
}

module.exports = {
  AsyncHandler,
};
