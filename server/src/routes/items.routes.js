import { Router } from 'express';
import { getItems, getItemById } from '../controllers/items.controller.js';
import validateId from '../middleware/validateId.js';

const router = Router();

router.get('/', getItems);
router.get('/:id', validateId, getItemById);

export default router;
