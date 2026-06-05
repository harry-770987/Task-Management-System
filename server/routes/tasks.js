const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const { readTasks, writeTasks } = require('../utils/db');

// 1. GET /tasks (Fetch all tasks with status filter & created_at sorting)
router.get('/', async (req, res) => {
  try {
    let tasks = await readTasks();
    const { status, sortBy, order } = req.query;

    // Filter by status if provided (pending / done)
    if (status && ['pending', 'done'].includes(status)) {
      tasks = tasks.filter(task => task.status === status);
    }

    // Sort by created_at (or title as bonus)
    // Default to sorting by created_at descending (newest first)
    const sortField = sortBy === 'title' ? 'title' : 'created_at';
    const sortOrder = order === 'asc' ? 1 : -1;

    tasks.sort((a, b) => {
      let valA = a[sortField] || '';
      let valB = b[sortField] || '';
      
      if (typeof valA === 'string') {
        return sortOrder * valA.localeCompare(valB);
      }
      return sortOrder * (valA > valB ? 1 : -1);
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: error.message });
  }
});

// 2. GET /tasks/:id (Get detailed task)
router.get('/:id', async (req, res) => {
  try {
    const tasks = await readTasks();
    const task = tasks.find(t => t.id === req.params.id);

    if (!task) {
      return res.status(404).json({ message: `Task with ID ${req.params.id} not found` });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch task details', error: error.message });
  }
});

// 3. POST /tasks (Create a new task)
router.post('/', async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    if (priority !== undefined && !['high', 'medium', 'low'].includes(priority)) {
      return res.status(400).json({ message: 'Priority must be high, medium, or low' });
    }

    const tasks = await readTasks();
    
    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description ? description.trim() : '',
      status: 'pending',
      priority: priority || 'medium',
      created_at: new Date().toISOString()
    };

    tasks.push(newTask);
    await writeTasks(tasks);

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task', error: error.message });
  }
});

// 4. PUT /tasks/:id (Update task details)
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;
    const tasks = await readTasks();
    
    const taskIndex = tasks.findIndex(t => t.id === req.params.id);
    if (taskIndex === -1) {
      return res.status(404).json({ message: `Task with ID ${req.params.id} not found` });
    }

    // Validation
    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({ message: 'Title cannot be empty' });
    }

    if (status !== undefined && !['pending', 'done'].includes(status)) {
      return res.status(400).json({ message: 'Status must be either pending or done' });
    }

    if (priority !== undefined && !['high', 'medium', 'low'].includes(priority)) {
      return res.status(400).json({ message: 'Priority must be either high, medium, or low' });
    }

    const task = tasks[taskIndex];
    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;

    tasks[taskIndex] = task;
    await writeTasks(tasks);

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task', error: error.message });
  }
});

// 5. DELETE /tasks/:id (Delete task)
router.delete('/:id', async (req, res) => {
  try {
    const tasks = await readTasks();
    const taskIndex = tasks.findIndex(t => t.id === req.params.id);

    if (taskIndex === -1) {
      return res.status(404).json({ message: `Task with ID ${req.params.id} not found` });
    }

    tasks.splice(taskIndex, 1);
    await writeTasks(tasks);

    res.status(200).json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete task', error: error.message });
  }
});

module.exports = router;
