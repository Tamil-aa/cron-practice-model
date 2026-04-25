const cron = require('node-cron');
const Task = require('../models/taskModel');

const startCron = () => {
  cron.schedule('*/1 * * * *', async () => {
    console.log('Cron running...');

    const tasks = await Task.find();
    console.log('Tasks in DB:', tasks.length);
  });
};

module.exports = startCron;