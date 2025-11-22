const User = require('../models/User');

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { fullName, phone, currentClass, profilePicture } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.fullName = fullName || user.fullName;
    user.phone = phone || user.phone;
    user.currentClass = currentClass || user.currentClass;
    user.profilePicture = profilePicture || user.profilePicture;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        currentClass: user.currentClass,
        interests: user.interests,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @desc    Update user interests
// @route   PUT /api/user/interests
// @access  Private
exports.updateInterests = async (req, res) => {
  try {
    const { interests } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.interests = interests;
    await user.save();

    res.json({
      success: true,
      message: 'Interests updated successfully',
      interests: user.interests,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};
