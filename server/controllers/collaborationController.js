const CollaborationRequest = require('../models/CollaborationRequest');
const Project = require('../models/Project');

// @desc    Request to join a project
// @route   POST /api/collaboration/request
// @access  Private
const createRequest = async (req, res, next) => {
  const { projectId, message } = req.body;

  try {
    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    const existingRequest = await CollaborationRequest.findOne({
      projectId,
      userId: req.user._id,
      status: 'pending',
    });

    if (existingRequest) {
      res.status(400);
      throw new Error('You already have a pending request for this project');
    }

    const request = await CollaborationRequest.create({
      projectId,
      userId: req.user._id,
      message,
    });

    res.status(201).json(request);
  } catch (error) {
    next(error);
  }
};

// @desc    Update request status (approve/reject)
// @route   PUT /api/collaboration/request/:id
// @access  Private (Creator or Admin)
const updateRequest = async (req, res, next) => {
  const { status } = req.body;

  try {
    const request = await CollaborationRequest.findById(req.params.id);
    if (!request) {
      res.status(404);
      throw new Error('Request not found');
    }

    const project = await Project.findById(request.projectId);

    if (
      project.createdBy.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      res.status(403);
      throw new Error('Not authorized to manage requests for this project');
    }

    request.status = status;
    await request.save();

    if (status === 'approved') {
      // Add user to teamMembers if not already there
      if (!project.teamMembers.includes(request.userId)) {
        project.teamMembers.push(request.userId);
        await project.save();
      }
    }

    res.json(request);
  } catch (error) {
    next(error);
  }
};

// @desc    Get requests for a project
// @route   GET /api/collaboration/project/:projectId
// @access  Private (Creator or Admin)
const getProjectRequests = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    if (
      project.createdBy.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      res.status(403);
      throw new Error('Not authorized to view requests');
    }

    const requests = await CollaborationRequest.find({
      projectId: req.params.projectId,
    }).populate('userId', 'name email');
    res.json(requests);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRequest,
  updateRequest,
  getProjectRequests,
};
