const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      const error = new Error('Unauthorized');
      error.statusCode = 401;
      throw error;
    }

    const secret = process.env.JWT_SECRET || 'your-secret-key';
    if (!secret) {
      const error = new Error('JWT secret not configured');
      error.statusCode = 500;
      throw error;
    }

    const payload = jwt.verify(token, secret);
    
    // Verify user still exists
    const user = await User.findById(payload.id).select('-password');
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 401;
      throw error;
    }

    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      err.statusCode = 401;
      err.message = 'Invalid or expired token';
    }
    next(err);
  }
}


