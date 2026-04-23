const express = require('express');
const router = express.Router();
const {
  createUpdate,
  getProjectUpdates,
} = require('../controllers/updateController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createUpdate);
router.get('/project/:projectId', protect, getProjectUpdates);

module.exports = router;
