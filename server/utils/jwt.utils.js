const jwt = require('jsonwebtoken');

/**
 * Generate Access Token
 * @param {Object} user 
 * @returns {string}
 */
exports.generateAccessToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || 'supersecretjwtkey123',
    { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
  );
};

/**
 * Generate Refresh Token
 * @param {Object} user 
 * @returns {string}
 */
exports.generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET || 'supersecretrefreshkey456',
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
  );
};
