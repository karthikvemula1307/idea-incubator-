const mongoose = require('mongoose');

const updateSchema = mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['progress', 'feedback'],
      default: 'progress',
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: true },
  }
);

const Update = mongoose.model('Update', updateSchema);
module.exports = Update;
