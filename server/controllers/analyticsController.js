const User = require('../models/User');
const Project = require('../models/Project');
const CollaborationRequest = require('../models/CollaborationRequest');

// @desc    Get platform stats
// @route   GET /api/analytics/stats
// @access  Private (Admin)
const getStats = async (req, res, next) => {
  try {
    const userCount = await User.countDocuments();
    const projectCount = await Project.countDocuments();
    const requestCount = await CollaborationRequest.countDocuments();
    
    // Status breakdown
    const statusBreakdown = await Project.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // User role breakdown
    const roleBreakdown = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    res.json({
      users: userCount,
      projects: projectCount,
      requests: requestCount,
      statusBreakdown,
      roleBreakdown
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };
