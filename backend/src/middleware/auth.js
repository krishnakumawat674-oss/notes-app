const jwt = require('jsonwebtoken');

/**
 * Protect routes: read Bearer token → verify → attach user id to req.
 * Concept: middleware sits between the request and the route handler.
 * Career tip: almost every company API uses this pattern for private data.
 */
function protect(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized. Missing token.' });
  }

  const token = header.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized. Invalid or expired token.' });
  }
}

module.exports = { protect };
