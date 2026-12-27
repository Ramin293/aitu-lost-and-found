import { findAll, findById } from '../models/items.model.js';
import AppError from '../utils/AppError.js';

// GET /api/items?type=&category=&status=&search=
export function getItems(req, res) {
  const { type, category, status, search } = req.query;
  const items = findAll({ type, category, status, search });
  res.status(200).json(items);
}

// GET /api/items/:id
export function getItemById(req, res) {
  const id = Number(req.params.id);
  const item = findById(id);

  if (!item) {
    throw new AppError(404, 'Item not found');
  }

  res.status(200).json(item);
}
