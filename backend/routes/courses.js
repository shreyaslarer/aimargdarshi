const express = require('express');
const router = express.Router();
const { getCourses, getRecommendedCourses } = require('../controllers/courseController');
const { protect } = require('../middleware/auth');

router.get('/', getCourses);
router.get('/recommended', protect, getRecommendedCourses);

module.exports = router;
