import { Router } from 'express';
import {
  createItem,
  deleteItem,
  getItemById,
  getItems,
} from '../controllers/items.controller.js';
import validateId from '../middleware/validateId.js';
import { validateCreate } from '../middleware/validateItem.js';

const router = Router();

router.get('/', getItems);
router.get('/:id', validateId, getItemById);
router.post('/', validateCreate, createItem);
router.delete('/:id', validateId, deleteItem);

export default router;
