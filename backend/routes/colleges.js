const express = require('express');
const router = express.Router();
const { getColleges, getNearbyColleges, getNearbyCollegesLive } = require('../controllers/collegeController');

router.get('/', getColleges);
router.get('/nearby', getNearbyColleges);
router.get('/nearby-live', getNearbyCollegesLive);

module.exports = router;
