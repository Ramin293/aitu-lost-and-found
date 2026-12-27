import AppError from '../utils/AppError.js';

// Runs when no route matched the request
export default function notFound(req, res, next) {
  next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`));
}
