const scholarshipScraper = require('../services/scholarshipScraper');

// Get all scholarships with filters (Real-time)
exports.getScholarships = async (req, res) => {
  try {
    const { class: classFilter, stream, type, search, sort } = req.query;
    
    // Fetch real-time scholarships
    let scholarships = await scholarshipScraper.fetchRealTimeScholarships();
    
    // Apply filters
    scholarships = scholarshipScraper.filterScholarships(scholarships, {
      class: classFilter,
      stream,
      type,
      search,
    });
    
    // Apply sorting
    scholarships = scholarshipScraper.sortScholarships(scholarships, sort || 'latest');
    
    res.json({
      success: true,
      count: scholarships.length,
      scholarships,
      realTime: true,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching scholarships:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching scholarships',
      error: error.message,
    });
  }
};

// Get recommended scholarships based on user profile (Real-time)
exports.getRecommendedScholarships = async (req, res) => {
  try {
    const { currentClass, stream } = req.query;
    
    // Fetch real-time scholarships
    let scholarships = await scholarshipScraper.fetchRealTimeScholarships();
    
    // Map stream names
    const streamMap = {
      'Science': 'Science',
      'Commerce': 'Commerce',
      'Arts & Humanities': 'Arts',
      'Vocational': 'All',
    };
    const mappedStream = stream && stream !== 'Not Selected' ? (streamMap[stream] || 'All') : 'All';
    
    // Filter by user profile
    scholarships = scholarshipScraper.filterScholarships(scholarships, {
      class: currentClass,
      stream: mappedStream,
    });
    
    // Sort by deadline (most urgent first) and limit to 3
    scholarships = scholarshipScraper.sortScholarships(scholarships, 'deadline').slice(0, 3);
    
    res.json({
      success: true,
      scholarships,
      realTime: true,
    });
  } catch (error) {
    console.error('Error fetching recommended scholarships:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching recommended scholarships',
      error: error.message,
    });
  }
};

// Get scholarship by title (Real-time)
exports.getScholarshipById = async (req, res) => {
  try {
    const scholarships = await scholarshipScraper.fetchRealTimeScholarships();
    const scholarship = scholarships.find(s => 
      s.title.toLowerCase().replace(/\s+/g, '-') === req.params.id.toLowerCase()
    );
    
    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: 'Scholarship not found',
      });
    }
    
    res.json({
      success: true,
      scholarship,
      realTime: true,
    });
  } catch (error) {
    console.error('Error fetching scholarship:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching scholarship',
      error: error.message,
    });
  }
};
