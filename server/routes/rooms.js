import express from 'express';
import { listRooms, getRoom, createRoom, updateRoom, deleteRoom } from '../controllers/roomsController.js';
import { requireAuth } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', listRooms);
router.get('/:id', getRoom);
router.post('/', requireAuth, createRoom);
router.put('/:id', requireAuth, updateRoom);
router.delete('/:id', requireAuth, deleteRoom);

export default router;


