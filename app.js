const express = require('express');
const app = express();

const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const startCron = require('./cron/scheduler');

app.use(express.json());

// DB connect
connectDB();

// routes
app.use('/tasks', taskRoutes);

// start cron
startCron();

app.listen(3000, () => {
  console.log('Server running on port 3000');
});