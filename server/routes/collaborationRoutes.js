const express = require('express');
const router = express.Router();
const {
  createRequest,
  updateRequest,
  getProjectRequests,
} = require('../controllers/collaborationController');
const { protect } = require('../middleware/authMiddleware');

router.post('/request', protect, createRequest);
router.put('/request/:id', protect, updateRequest);
router.get('/project/:projectId', protect, getProjectRequests);

module.exports = router;
