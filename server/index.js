const express = require('express');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Allows parsing of JSON request bodies

// Routes - Mount on /tasks directly to match the assignment requirements
app.use('/tasks', taskRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('Task Manager API is running...');
});

// Start server only if we are not running integration tests
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

// Export app for unit testing with supertest
module.exports = app;
