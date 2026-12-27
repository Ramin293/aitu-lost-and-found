import AppError from '../utils/AppError.js';

const TEXT_FIELDS = ['title', 'category', 'location', 'contact'];
const REQUIRED_FIELDS = ['type', ...TEXT_FIELDS];
const TYPES = ['lost', 'found'];
const STATUSES = ['open', 'returned'];

function checkFields(body) {
  const data = {};

  for (const field of TEXT_FIELDS) {
    const value = body[field];

    if (value === undefined) {
      continue;
    }
    if (typeof value !== 'string') {
      throw new AppError(400, `Field "${field}" must be a string`);
    }
    if (value.trim() === '') {
      throw new AppError(400, `Field "${field}" is required`);
    }

    data[field] = value.trim();
  }

  if (body.type !== undefined) {
    if (!TYPES.includes(body.type)) {
      throw new AppError(400, 'Field "type" must be "lost" or "found"');
    }
    data.type = body.type;
  }

  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      throw new AppError(400, 'Field "status" must be "open" or "returned"');
    }
    data.status = body.status;
  }

  return data;
}

export function validateCreate(req, res, next) {
  const body = req.body ?? {};

  for (const field of REQUIRED_FIELDS) {
    if (body[field] === undefined) {
      throw new AppError(400, `Field "${field}" is required`);
    }
  }

  req.body = checkFields(body);
  next();
}

export function validateUpdate(req, res, next) {
  const data = checkFields(req.body ?? {});

  if (Object.keys(data).length === 0) {
    throw new AppError(400, 'Send at least one field to update');
  }

  req.body = data;
  next();
}
