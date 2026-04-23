const Task = require('../models/Task');
const Project = require('../models/Project');

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private (Creator/Mentor/Admin)
const createTask = async (req, res, next) => {
  const { projectId, title, description, assignedTo, deadline } = req.body;

  try {
    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    // Check permissions: creator, mentor in project, or admin
    const isCreator = project.createdBy.toString() === req.user._id.toString();
    const isMentor = project.mentorIds.includes(req.user._id);
    const isAdmin = req.user.role === 'admin';

    if (!isCreator && !isMentor && !isAdmin) {
      res.status(403);
      throw new Error('Not authorized to create tasks for this project');
    }

    const task = await Task.create({
      projectId,
      title,
      description,
      assignedTo,
      deadline,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Get tasks for a project
// @route   GET /api/tasks/project/:projectId
// @access  Private
const getProjectTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId }).populate(
      'assignedTo',
      'name email'
    );
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.status = req.body.status || task.status;
    task.assignedTo = req.body.assignedTo || task.assignedTo;
    task.deadline = req.body.deadline || task.deadline;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getProjectTasks,
  updateTask,
};
