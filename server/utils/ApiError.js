/**
 * Custom operational error class
 */
export class ApiError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    super(message);
    this.statusCode  = statusCode;
    this.errors      = errors;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(msg, errors = null)  { return new ApiError(msg, 400, errors); }
  static unauthorized(msg = 'Not authorized') { return new ApiError(msg, 401); }
  static forbidden(msg = 'Forbidden')    { return new ApiError(msg, 403); }
  static notFound(msg = 'Not found')     { return new ApiError(msg, 404); }
  static conflict(msg)                   { return new ApiError(msg, 409); }
  static tooMany(msg)                    { return new ApiError(msg, 429); }
  static internal(msg = 'Server error')  { return new ApiError(msg, 500); }
}
