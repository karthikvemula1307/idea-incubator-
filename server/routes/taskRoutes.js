const express = require('express');
const router = express.Router();
const {
  createTask,
  getProjectTasks,
  updateTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createTask);
router.get('/project/:projectId', protect, getProjectTasks);
router.put('/:id', protect, updateTask);

module.exports = router;
