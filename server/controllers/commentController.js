import Comment from '../models/Comment.js';
import Task from '../models/Task.js';
import Activity from '../models/Activity.js';

// @desc    Get comments for a task
// @route   GET /api/comments?task=:taskId
// @access  Private
export const getComments = async (req, res) => {
  try {
    const { task } = req.query;

    if (!task) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    const comments = await Comment.find({ task })
      .populate('user', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create comment
// @route   POST /api/comments
// @access  Private
export const createComment = async (req, res) => {
  try {
    const { task, content } = req.body;

    const taskData = await Task.findById(task);
    if (!taskData) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const comment = await Comment.create({
      task,
      user: req.user._id,
      content
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate('user', 'name email avatar');

    // Create activity
    await Activity.create({
      project: taskData.project,
      task,
      user: req.user._id,
      action: 'commented',
      details: { content: content.substring(0, 50) }
    });

    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update comment
// @route   PUT /api/comments/:id
// @access  Private
export const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user is the comment owner
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this comment' });
    }

    comment.content = req.body.content || comment.content;

    const updatedComment = await comment.save();

    const populatedComment = await Comment.findById(updatedComment._id)
      .populate('user', 'name email avatar');

    res.json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete comment
// @route   DELETE /api/comments/:id
// @access  Private
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user is the comment owner
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    await comment.deleteOne();

    res.json({ message: 'Comment removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
