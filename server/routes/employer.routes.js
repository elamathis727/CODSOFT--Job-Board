const express = require('express');
const router = express.Router();
const employerController = require('../controllers/employer.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isEmployer } = require('../middleware/role.middleware');

router.use(authenticate, isEmployer);

router.get('/dashboard', employerController.getDashboard);
router.get('/jobs', employerController.getJobs);
router.put('/profile', employerController.updateProfile);

module.exports = router;
