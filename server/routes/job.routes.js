const express = require('express');
const router = express.Router();
const jobController = require('../controllers/job.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isEmployer } = require('../middleware/role.middleware');

router.get('/', jobController.getJobs);
router.get('/featured', jobController.getFeaturedJobs);
router.get('/:id', jobController.getJobById);

// Protected Employer routes
router.post('/', authenticate, isEmployer, jobController.createJob);
router.put('/:id', authenticate, isEmployer, jobController.updateJob);
router.delete('/:id', authenticate, isEmployer, jobController.deleteJob);

module.exports = router;
