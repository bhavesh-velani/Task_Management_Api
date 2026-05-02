import { Router } from 'express';
import {
  completeTask,
  createTask,
  deleteTask,
  getAllTasks,
  getTaskById,
  updateTask
} from '../controllers/task.controller.js';

const router = Router();

router.route('/').post(createTask).get(getAllTasks);
router.route('/:id').get(getTaskById).patch(updateTask).delete(deleteTask);
router.patch('/:id/complete', completeTask);

export default router;
