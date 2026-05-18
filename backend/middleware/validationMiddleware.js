const { body, validationResult } = require('express-validator');

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Employee validation rules
const employeeValidationRules = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('department').notEmpty().withMessage('Department is required').trim(),
  body('skills').isArray().withMessage('Skills must be an array'),
  body('performanceScore')
    .notEmpty().withMessage('Performance score is required')
    .isFloat({ min: 0, max: 100 }).withMessage('Performance score must be between 0 and 100'),
  body('experience')
    .notEmpty().withMessage('Experience is required')
    .isFloat({ min: 0 }).withMessage('Experience must be a non-negative number'),
];

// Auth validation rules
const signupValidationRules = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const loginValidationRules = [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

module.exports = {
  validate,
  employeeValidationRules,
  signupValidationRules,
  loginValidationRules,
};
