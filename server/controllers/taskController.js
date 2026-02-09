import Task from '../models/Task.js';
import Project from '../models/Project.js';
import Activity from '../models/Activity.js';
import cloudinary from '../config/cloudinary.js';

// @desc    Get all tasks for a project
// @route   GET /api/tasks?project=:projectId
// @access  Private
export const getTasks = async (req, res) => {
  try {
    const { project } = req.query;

    if (!project) {
      return res.status(400).json({ message: 'Project ID is required' });
    }

    const tasks = await Task.find({ project })
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email avatar')
      .sort({ order: 1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
export const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email avatar')
      .populate('project', 'title');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      column,
      assignedTo,
      priority,
      status,
      dueDate,
      tags
    } = req.body;

    // Get the highest order number for this column
    const tasksInColumn = await Task.find({ project, column });
    const order = tasksInColumn.length;

    const task = await Task.create({
      title,
      description,
      project,
      column,
      assignedTo: assignedTo || [],
      priority: priority || 'medium',
      status: status || 'todo',
      dueDate,
      tags: tags || [],
      order,
      createdBy: req.user._id
    });

    const populatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email avatar');

    // Create activity
    await Activity.create({
      project,
      task: task._id,
      user: req.user._id,
      action: 'created',
      details: { title }
    });

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const {
      title,
      description,
      assignedTo,
      priority,
      status,
      dueDate,
      tags
    } = req.body;

    task.title = title || task.title;
    task.description = description !== undefined ? description : task.description;
    task.assignedTo = assignedTo !== undefined ? assignedTo : task.assignedTo;
    task.priority = priority || task.priority;
    task.status = status || task.status;
    task.dueDate = dueDate !== undefined ? dueDate : task.dueDate;
    task.tags = tags !== undefined ? tags : task.tags;

    const updatedTask = await task.save();

    const populatedTask = await Task.findById(updatedTask._id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email avatar');

    // Create activity
    await Activity.create({
      project: task.project,
      task: task._id,
      user: req.user._id,
      action: 'updated',
      details: { title: task.title }
    });

    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Move task to different column
// @route   PATCH /api/tasks/:id/move
// @access  Private
export const moveTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const { column, order, status } = req.body;

    const oldColumn = task.column;
    task.column = column;
    task.order = order !== undefined ? order : task.order;
    if (status) task.status = status;

    await task.save();

    // Reorder tasks in old column
    await Task.updateMany(
      { project: task.project, column: oldColumn, order: { $gt: task.order } },
      { $inc: { order: -1 } }
    );

    const populatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email avatar');

    // Create activity
    const projectData = await Project.findById(task.project);
    const oldColumnName = projectData.columns.find(col => col._id.toString() === oldColumn.toString())?.name;
    const newColumnName = projectData.columns.find(col => col._id.toString() === column.toString())?.name;

    await Activity.create({
      project: task.project,
      task: task._id,
      user: req.user._id,
      action: 'moved',
      details: {
        title: task.title,
        from: oldColumnName,
        to: newColumnName
      }
    });

    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await task.deleteOne();

    // Create activity
    await Activity.create({
      project: task.project,
      user: req.user._id,
      action: 'deleted',
      details: { title: task.title }
    });

    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add attachment to task
// @route   POST /api/tasks/:id/attachments
// @access  Private
export const addAttachment = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Upload to cloudinary (or save locally if not configured)
    let fileUrl = '';
    
    try {
      // Convert buffer to base64
      const b64 = Buffer.from(req.file.buffer).toString('base64');
      const dataURI = `data:${req.file.mimetype};base64,${b64}`;

      const result = await cloudinary.uploader.upload(dataURI, {
        folder: 'taskflow',
        resource_type: 'auto'
      });

      fileUrl = result.secure_url;
    } catch (cloudinaryError) {
      // If cloudinary is not configured, use a placeholder
      fileUrl = `https://via.placeholder.com/150?text=${encodeURIComponent(req.file.originalname)}`;
    }

    task.attachments.push({
      filename: req.file.originalname,
      url: fileUrl,
      uploadedBy: req.user._id
    });

    await task.save();

    const populatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email avatar')
      .populate('attachments.uploadedBy', 'name email avatar');

    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track time on task
// @route   POST /api/tasks/:id/time-track
// @access  Private
export const trackTime = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const { startTime, endTime, duration } = req.body;

    task.timeTracking.sessions.push({
      startTime,
      endTime,
      duration
    });

    task.timeTracking.actual += duration;

    await task.save();

    const populatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email avatar');

    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
