const resourcesDataService = require('../services/resourcesDataService');

// Get all resources with filters
exports.getResources = async (req, res) => {
  try {
    const { category, class: classFilter, subject, isFree, search } = req.query;
    
    let resources = resourcesDataService.filterResources({
      category,
      class: classFilter,
      subject,
      isFree: isFree === 'true' ? true : isFree === 'false' ? false : undefined,
      search,
    });
    
    res.json({
      success: true,
      count: resources.length,
      resources,
      realTime: true,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching resources:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching resources',
      error: error.message,
    });
  }
};

// Get popular resources
exports.getPopularResources = async (req, res) => {
  try {
    const resources = resourcesDataService.getPopularResources(6);
    
    res.json({
      success: true,
      resources,
      realTime: true,
    });
  } catch (error) {
    console.error('Error fetching popular resources:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching popular resources',
      error: error.message,
    });
  }
};

// Get resource by ID
exports.getResourceById = async (req, res) => {
  try {
    const resource = resourcesDataService.getResourceById(req.params.id);
    
    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found',
      });
    }
    
    res.json({
      success: true,
      resource,
      realTime: true,
    });
  } catch (error) {
    console.error('Error fetching resource:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching resource',
      error: error.message,
    });
  }
};
