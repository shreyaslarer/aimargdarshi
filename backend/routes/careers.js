const express = require('express');
const router = express.Router();
const careerController = require('../controllers/careerController');

// Get all careers with filters
router.get('/', careerController.getCareers);

// Get recommended careers
router.get('/recommended', careerController.getRecommendedCareers);

// Get career by ID
router.get('/:id', careerController.getCareerById);

module.exports = router;
