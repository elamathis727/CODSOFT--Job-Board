const express = require('express');
const router = express.Router();
const candidateController = require('../controllers/candidate.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { isCandidate } = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

router.use(authenticate, isCandidate);

router.get('/dashboard', candidateController.getDashboard);
router.put('/profile', candidateController.updateProfile);
router.post('/resume', upload.single('resume'), candidateController.uploadResume);
router.get('/saved-jobs', candidateController.getSavedJobs);
router.post('/save/:jobId', candidateController.saveJob);
router.delete('/save/:jobId', candidateController.unsaveJob);

module.exports = router;
