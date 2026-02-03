const Task = require('../models/Task');

// Create task
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    if (!title) return res.status(400).json({ success: false, message: 'Title is required' });
    const task = await Task.create({ title, description: description || '', status: status || 'todo', user: req.userId });
    res.status(201).json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// List tasks with optional filter/search
exports.listTasks = async (req, res, next) => {
  try {
    const { status, q } = req.query;
    const filter = { user: req.userId };
    if (status) filter.status = status;
    if (q) filter.title = { $regex: q, $options: 'i' };
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

// Get single task
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// Update task
exports.updateTask = async (req, res, next) => {
  try {
    const updates = req.body;
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.userId }, { $set: updates }, { new: true });
    if (!task) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// Delete task
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};
