import { Router } from 'express';
import {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  updateItem,
} from '../controllers/items.controller.js';
import validateId from '../middleware/validateId.js';
import { validateCreate, validateUpdate } from '../middleware/validateItem.js';

const router = Router();

router.get('/', getItems);
router.get('/:id', validateId, getItemById);
router.post('/', validateCreate, createItem);
router.patch('/:id', validateId, validateUpdate, updateItem);
router.delete('/:id', validateId, deleteItem);

export default router;
