const { Profile, User } = require('../models');

// Get all profiles
exports.getProfiles = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search } = req.query;

    const query = {};
    
    // Search in website_key
    if (search) {
      query.website_key = { $regex: search, $options: 'i' };
    }

    const profiles = await Profile.find(query)
      .populate('user_id', 'name email role')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Profile.countDocuments(query);

    res.json({
      success: true,
      data: {
        profiles,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalProfiles: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single profile by ID
exports.getProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const profile = await Profile.findById(id)
      .populate('user_id', 'name email role');
    
    if (!profile) {
      const error = new Error('Profile not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
};

// Get profile by user ID
exports.getProfileByUserId = async (req, res, next) => {
  try {
    const { userId } = req.params;
    
    const profile = await Profile.findOne({ user_id: userId })
      .populate('user_id', 'name email role');
    
    if (!profile) {
      const error = new Error('Profile not found for this user');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
};

// Create new profile
exports.createProfile = async (req, res, next) => {
  try {
    const { website_key, profile_pic, user_id } = req.body;
    
    // Validation
    if (!user_id) {
      const error = new Error('user_id is required');
      error.statusCode = 400;
      throw error;
    }

    // Verify user exists
    const user = await User.findById(user_id);
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if profile already exists for this user
    const existingProfile = await Profile.findOne({ user_id });
    if (existingProfile) {
      const error = new Error('Profile already exists for this user');
      error.statusCode = 409;
      throw error;
    }

    // Check if website_key is unique if provided
    if (website_key) {
      const existingWebsiteKey = await Profile.findOne({ website_key });
      if (existingWebsiteKey) {
        const error = new Error('Website key already exists');
        error.statusCode = 409;
        throw error;
      }
    }

    const profile = new Profile({
      website_key: website_key || null,
      profile_pic: profile_pic || null,
      user_id
    });

    await profile.save();
    
    // Populate the created profile
    await profile.populate('user_id', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Profile created successfully',
      data: profile
    });
  } catch (err) {
    next(err);
  }
};

// Update profile
exports.updateProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { website_key, profile_pic } = req.body;
    
    const profile = await Profile.findById(id);
    if (!profile) {
      const error = new Error('Profile not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if website_key is unique if provided and different from current
    if (website_key && website_key !== profile.website_key) {
      const existingWebsiteKey = await Profile.findOne({ 
        website_key, 
        _id: { $ne: id } 
      });
      if (existingWebsiteKey) {
        const error = new Error('Website key already exists');
        error.statusCode = 409;
        throw error;
      }
    }

    // Update fields
    if (website_key !== undefined) profile.website_key = website_key;
    if (profile_pic !== undefined) profile.profile_pic = profile_pic;

    await profile.save();
    
    // Populate the updated profile
    await profile.populate('user_id', 'name email role');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: profile
    });
  } catch (err) {
    next(err);
  }
};

// Delete profile
exports.deleteProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const profile = await Profile.findByIdAndDelete(id);
    if (!profile) {
      const error = new Error('Profile not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({
      success: true,
      message: 'Profile deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};

// Get profile by website key
exports.getProfileByWebsiteKey = async (req, res, next) => {
  try {
    const { websiteKey } = req.params;
    
    const profile = await Profile.findOne({ website_key: websiteKey })
      .populate('user_id', 'name email role');
    
    if (!profile) {
      const error = new Error('Profile not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
};
