const express = require('express');
const router = express.Router();
const scholarshipController = require('../controllers/scholarshipController');

// Get all scholarships with filters
router.get('/', scholarshipController.getScholarships);

// Get recommended scholarships
router.get('/recommended', scholarshipController.getRecommendedScholarships);

// Get scholarship by ID
router.get('/:id', scholarshipController.getScholarshipById);

module.exports = router;
