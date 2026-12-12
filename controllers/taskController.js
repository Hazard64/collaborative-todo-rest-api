const mongoose = require('mongoose');
const Task = require('../models/Task');

const editableFields = ['title', 'description', 'isCompleted', 'dueDate'];

function pickEditableFields(body) {
  return Object.fromEntries(
    editableFields
      .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
      .map((field) => [field, body[field]])
  );
}

function validateId(id, res) {
  if (!mongoose.isValidObjectId(id)) {
    res.status(404).json({ error: 'Task not found.' });
    return false;
  }
  return true;
}

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(pickEditableFields(req.body));
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (Object.prototype.hasOwnProperty.call(req.query, 'completed')) {
      if (req.query.completed !== 'true' && req.query.completed !== 'false') {
        return res.status(400).json({ error: 'completed must be true or false.' });
      }
      filter.isCompleted = req.query.completed === 'true';
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

exports.getTask = async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found.' });
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

exports.updateTask = (replace = false) => async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;
  try {
    const updates = pickEditableFields(req.body);
    if (replace && !Object.prototype.hasOwnProperty.call(updates, 'title')) {
      return res.status(400).json({ error: 'Title is required for PUT.' });
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'Provide at least one task field to update.' });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
      context: 'query',
    });
    if (!task) return res.status(404).json({ error: 'Task not found.' });
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found.' });
    res.status(200).json({ message: 'Task deleted.', id: task.id });
  } catch (error) {
    next(error);
  }
};
