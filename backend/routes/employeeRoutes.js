const express = require('express');
const router = express.Router();
const {
  addEmployee,
  getAllEmployees,
  searchEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');
const {
  employeeValidationRules,
  validate,
} = require('../middleware/validationMiddleware');

// All routes are protected
router.use(protect);

router.route('/').get(getAllEmployees).post(employeeValidationRules, validate, addEmployee);

router.get('/search', searchEmployees);

router
  .route('/:id')
  .get(getEmployeeById)
  .put(updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
