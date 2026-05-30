const { body } = require('express-validator');

exports.registerValidator = [
  body('email').isEmail().withMessage('Must be a valid email address'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .isIn(['EMPLOYER', 'CANDIDATE'])
    .withMessage('Role must be EMPLOYER or CANDIDATE'),
];

exports.loginValidator = [
  body('email').isEmail().withMessage('Must be a valid email address'),
  body('password').notEmpty().withMessage('Password is required'),
];
