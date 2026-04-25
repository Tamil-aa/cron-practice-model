const Task = require('../models/taskModel');

const createTask = async (req, res) => {
  try {
    const { name } = req.body;

    // validation
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Task name is required'
      });
    }

    // create instead of save
    const task = await Task.create({ name });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task
    });

  } catch (error) {
    console.error('Create Task Error');

    res.status(500).json({
      success: false,
      message: 'Something went wrong while creating task',
    });
  }
};

module.exports = { createTask };
const fetchTasks = async (req, res) => {
  try {
    const tasks = await Task.find();

    res.status(200).json({
      success: true,
      message: tasks.length
        ? 'Tasks fetched successfully'
        : 'No tasks found',
      count: tasks.length,
      data: tasks
    });

  } catch (error) {
    console.error('Fetch Tasks Error');

    res.status(500).json({
      success: false,
      message: 'Something went wrong while fetching tasks',
    });
  }
};

module.exports = { createTask, fetchTasks };