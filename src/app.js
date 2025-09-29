const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());
app.use(cors({
  origin: true, // Allow all origins for development
  credentials: true
}));
app.use(express.json());

app.use('/api', routes);  // All routes prefixed with /api

app.use(errorHandler); // Global error handler

module.exports = app;
