const mongoose = require('mongoose');

const collaborationRequestSchema = mongoose.Schema(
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
    message: String,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: { createdAt: 'requestedAt', updatedAt: true },
  }
);

const CollaborationRequest = mongoose.model(
  'CollaborationRequest',
  collaborationRequestSchema
);
module.exports = CollaborationRequest;
