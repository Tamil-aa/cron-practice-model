const express = require('express');
const router = express.Router();
const { createTask, fetchTasks } = require('../controllers/taskController');

router.post('/add', createTask);
router.get('/all', fetchTasks);

module.exports = router;