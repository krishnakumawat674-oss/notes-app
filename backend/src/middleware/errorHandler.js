/**
 * Central error handler — last middleware in the chain.
 * Concept: one place to format errors keeps route handlers clean.
 */
function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.statusCode || 500;
  const message = err.message || 'Server error';

  // Mongoose validation errors (bad input shape)
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  // Duplicate key (e.g. same email twice)
  if (err.code === 11000) {
    return res.status(409).json({ message: 'That value already exists.' });
  }

  res.status(status).json({ message });
}

module.exports = errorHandler;
