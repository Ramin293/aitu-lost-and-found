import { Router } from 'express';
import {
  deleteItem,
  getItemById,
  getItems,
} from '../controllers/items.controller.js';
import validateId from '../middleware/validateId.js';

const router = Router();

router.get('/', getItems);
router.get('/:id', validateId, getItemById);
router.delete('/:id', validateId, deleteItem);

export default router;
