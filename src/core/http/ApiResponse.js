class ApiResponse {
  static success(res, payload) {
    return res.status(payload.statusCode || 200).json({
      success: true,
      message: payload.message || "Success",
      data: payload.data || null,
      meta: payload.meta || null,
    });
  }

  static created(res, payload) {
    return ApiResponse.success(res, {
      ...payload,
      statusCode: 201,
    });
  }
}

module.exports = {
  ApiResponse,
};
