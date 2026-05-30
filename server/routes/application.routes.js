const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/application.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isCandidate, isEmployer } = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

// Candidate routes
router.post('/:jobId', authenticate, isCandidate, upload.single('resume'), applicationController.apply);
router.get('/mine', authenticate, isCandidate, applicationController.getMyApplications);

// Employer routes
router.get('/job/:jobId', authenticate, isEmployer, applicationController.getJobApplicants);
router.put('/:id/status', authenticate, isEmployer, applicationController.updateStatus);

module.exports = router;
