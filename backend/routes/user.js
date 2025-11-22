const express = require('express');
const router = express.Router();
const { updateProfile, updateInterests } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.put('/profile', protect, updateProfile);
router.put('/interests', protect, updateInterests);

module.exports = router;
