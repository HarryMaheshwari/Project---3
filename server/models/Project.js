import mongoose from 'mongoose';

const columnSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  order: {
    type: Number,
    required: true
  },
  color: {
    type: String,
    default: '#3b82f6'
  }
});

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a project title'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  columns: {
    type: [columnSchema],
    default: [
      { name: 'To Do', order: 0, color: '#94a3b8' },
      { name: 'In Progress', order: 1, color: '#3b82f6' },
      { name: 'Review', order: 2, color: '#f59e0b' },
      { name: 'Done', order: 3, color: '#10b981' }
    ]
  }
}, {
  timestamps: true
});

export default mongoose.model('Project', projectSchema);
