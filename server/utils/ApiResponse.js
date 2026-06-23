/**
 * Standardised API response envelope
 * { success, message, data, meta }
 */
export class ApiResponse {
  static success(res, data = null, message = 'Success', statusCode = 200, meta = {}) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      ...(Object.keys(meta).length ? { meta } : {}),
    });
  }

  static created(res, data, message = 'Created successfully') {
    return this.success(res, data, message, 201);
  }

  static paginated(res, data, page, pages, total, message = 'Success') {
    return this.success(res, data, message, 200, { page, pages, total });
  }

  static error(res, message = 'Something went wrong', statusCode = 500, errors = null) {
    return res.status(statusCode).json({
      success: false,
      message,
      ...(errors ? { errors } : {}),
    });
  }
}
