const careerDataService = require('../services/careerDataService');

// Get all careers with filters
exports.getCareers = async (req, res) => {
  try {
    const { stream, demand, salaryRange, search } = req.query;
    
    let careers = careerDataService.filterCareers({
      stream,
      demand,
      salaryRange,
      search,
    });
    
    res.json({
      success: true,
      count: careers.length,
      careers,
      realTime: true,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching careers:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching careers',
      error: error.message,
    });
  }
};

// Get recommended careers
exports.getRecommendedCareers = async (req, res) => {
  try {
    const { stream } = req.query;
    
    const careers = careerDataService.getRecommendedCareers(stream, 3);
    
    res.json({
      success: true,
      careers,
      realTime: true,
    });
  } catch (error) {
    console.error('Error fetching recommended careers:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching recommended careers',
      error: error.message,
    });
  }
};

// Get career by ID
exports.getCareerById = async (req, res) => {
  try {
    const career = careerDataService.getCareerById(req.params.id);
    
    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career not found',
      });
    }
    
    res.json({
      success: true,
      career,
      realTime: true,
    });
  } catch (error) {
    console.error('Error fetching career:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching career',
      error: error.message,
    });
  }
};
