const Project = require('../models/Project');

// @desc    Create a project
// @route   POST /api/projects
// @access  Private
const createProject = async (req, res, next) => {
  const { title, description, tags } = req.body;

  try {
    const project = await Project.create({
      title,
      description,
      tags,
      createdBy: req.user._id,
      teamMembers: [req.user._id],
    });

    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all projects (with filtering)
// @route   GET /api/projects
// @access  Public
const getProjects = async (req, res, next) => {
  try {
    const { keyword, tag, status } = req.query;

    let query = {};

    if (keyword) {
      query.title = { $regex: keyword, $options: 'i' };
    }

    if (tag) {
      query.tags = tag;
    }

    if (status) {
      query.status = status;
    }

    const projects = await Project.find(query)
      .populate('createdBy', 'name email')
      .populate('teamMembers', 'name email');
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('teamMembers', 'name email')
      .populate('mentorIds', 'name email');

    if (project) {
      res.json(project);
    } else {
      res.status(404);
      throw new Error('Project not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      if (
        project.createdBy.toString() !== req.user._id.toString() &&
        req.user.role !== 'admin'
      ) {
        res.status(403);
        throw new Error('Not authorized to update this project');
      }

      project.title = req.body.title || project.title;
      project.description = req.body.description || project.description;
      project.tags = req.body.tags || project.tags;
      project.status = req.body.status || project.status;

      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404);
      throw new Error('Project not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      if (
        project.createdBy.toString() !== req.user._id.toString() &&
        req.user.role !== 'admin'
      ) {
        res.status(403);
        throw new Error('Not authorized to delete this project');
      }

      await Project.deleteOne({ _id: project._id });
      res.json({ message: 'Project removed' });
    } else {
      res.status(404);
      throw new Error('Project not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get recommended projects based on user skills
// @route   GET /api/projects/recommended
// @access  Private
const getRecommendedProjects = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user || user.skills.length === 0) {
      // If no skills, just return latest projects
      const projects = await Project.find({}).sort({ createdAt: -1 }).limit(6).populate('createdBy', 'name');
      return res.json(projects);
    }

    // Match projects that have any of the user's skills in their tags
    const projects = await Project.find({
      tags: { $in: user.skills },
      createdBy: { $ne: req.user._id }
    }).limit(6).populate('createdBy', 'name');

    res.json(projects);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getRecommendedProjects,
};
