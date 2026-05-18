const express = require('express');
const router = express.Router();
const { signup, login, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const {
  signupValidationRules,
  loginValidationRules,
  validate,
} = require('../middleware/validationMiddleware');

router.post('/signup', signupValidationRules, validate, signup);
router.post('/login', loginValidationRules, validate, login);
router.get('/profile', protect, getProfile);

module.exports = router;
