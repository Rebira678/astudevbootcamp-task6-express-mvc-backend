const express = require('express');
const apiRoutes = require('./routes/apiRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

/**
 * Global Middleware
 */
app.use(express.json());

/**
 * Base API Route
 */
app.use('/api', apiRoutes);
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API is running. Use /api to access endpoints.'
  });
});


/**
 * Handle Unknown Routes
 */
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'API route not found'
  });
});

/**
 * Central Error Handler
 */
app.use(errorHandler);

module.exports = app;
