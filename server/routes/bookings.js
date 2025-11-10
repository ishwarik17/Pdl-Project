import express from 'express';
import { list, get, create, update, remove } from '../controllers/bookingsController.js';
import { requireAuth } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', list);
router.get('/:id', get);
router.post('/', requireAuth, create);
router.put('/:id', requireAuth, update);
router.delete('/:id', requireAuth, remove);

export default router;


