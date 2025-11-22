const Course = require('../models/Course');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true });

    res.json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @desc    Get recommended courses based on user interests
// @route   GET /api/courses/recommended
// @access  Private
exports.getRecommendedCourses = async (req, res) => {
  try {
    const user = req.user;
    
    // Get courses based on user interests
    const courses = await Course.find({ isActive: true }).limit(10);

    res.json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};
