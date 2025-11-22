const express = require('express');
const router = express.Router();
const resourcesController = require('../controllers/resourcesController');

// Get all resources with filters
router.get('/', resourcesController.getResources);

// Get popular resources
router.get('/popular', resourcesController.getPopularResources);

// Get resource by ID
router.get('/:id', resourcesController.getResourceById);

module.exports = router;
