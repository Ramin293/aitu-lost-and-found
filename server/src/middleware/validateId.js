import AppError from '../utils/AppError.js';

// Used on /:id routes: the id must be a positive whole number
export default function validateId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, 'Id must be a positive integer');
  }

  next();
}
