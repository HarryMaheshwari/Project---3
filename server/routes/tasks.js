import express from 'express';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  moveTask,
  deleteTask,
  addAttachment,
  trackTime
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.route('/')
  .get(protect, getTasks)
  .post(protect, createTask);

router.route('/:id')
  .get(protect, getTask)
  .put(protect, updateTask)
  .delete(protect, deleteTask);

router.patch('/:id/move', protect, moveTask);
router.post('/:id/attachments', protect, upload.single('file'), addAttachment);
router.post('/:id/time-track', protect, trackTime);

export default router;
