/**
 * Middleware to check if user is an Employer
 */
exports.isEmployer = (req, res, next) => {
  if (req.user && req.user.role === 'EMPLOYER') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied. Employer role required.' });
};

/**
 * Middleware to check if user is a Candidate
 */
exports.isCandidate = (req, res, next) => {
  if (req.user && req.user.role === 'CANDIDATE') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied. Candidate role required.' });
};
