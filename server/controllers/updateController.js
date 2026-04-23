const Update = require('../models/Update');
const Project = require('../models/Project');

// @desc    Post an update or feedback
// @route   POST /api/updates
// @access  Private
const createUpdate = async (req, res, next) => {
  const { projectId, message, type } = req.body;

  try {
    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    // Permission logic
    const isTeamMember = project.teamMembers.includes(req.user._id);
    const isMentor = project.mentorIds.includes(req.user._id);
    const isAdmin = req.user.role === 'admin';

    if (type === 'feedback' && req.user.role !== 'mentor' && !isAdmin) {
      res.status(403);
      throw new Error('Only mentors or admins can post feedback');
    }

    if (!isTeamMember && !isMentor && !isAdmin) {
      res.status(403);
      throw new Error('Not authorized to post updates for this project');
    }

    const update = await Update.create({
      projectId,
      userId: req.user._id,
      message,
      type: type || 'progress',
    });

    res.status(201).json(update);
  } catch (error) {
    next(error);
  }
};

// @desc    Get updates for a project
// @route   GET /api/updates/project/:projectId
// @access  Private
const getProjectUpdates = async (req, res, next) => {
  try {
    const updates = await Update.find({
      projectId: req.params.projectId,
    }).populate('userId', 'name email role');
    res.json(updates);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createUpdate,
  getProjectUpdates,
};
