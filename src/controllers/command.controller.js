const { Command, Post } = require('../models');

// Get all commands
exports.getCommands = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, subject, website_id } = req.query;

    const query = {};
    
    // Search in command or subject
    if (search) {
      query.$or = [
        { command: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by subject
    if (subject) {
      query.subject = { $regex: subject, $options: 'i' };
    }
    
    // Filter by website_id
    if (website_id) {
      query.website_id = website_id;
    }

    const commands = await Command.find(query)
      .populate('profile_id', 'profile_pic website_key user_id')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Command.countDocuments(query);

    res.json({
      success: true,
      data: {
        commands,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalCommands: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single command by ID
exports.getCommand = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const command = await Command.findById(id)
      .populate('profile_id', 'profile_pic website_key user_id');
    
    if (!command) {
      const error = new Error('Command not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: command });
  } catch (err) {
    next(err);
  }
};

// Create new command
exports.createCommand = async (req, res, next) => {
  try {
    const { command, profile_id, website_id, subject } = req.body;
    
    // Validation
    if (!command || !profile_id || !subject) {
      const error = new Error('Command, profile_id, and subject are required');
      error.statusCode = 400;
      throw error;
    }

    // Verify profile exists
    const profile = await Post.findById(profile_id); // Note: This seems to be a mistake in the model - profile_id references Post instead of Profile
    if (!profile) {
      const error = new Error('Profile not found');
      error.statusCode = 404;
      throw error;
    }

    const commandDoc = new Command({
      command: command.trim(),
      profile_id,
      website_id: website_id || null,
      subject: subject.trim()
    });

    await commandDoc.save();
    
    // Populate the created command
    await commandDoc.populate('profile_id', 'profile_pic website_key user_id');

    res.status(201).json({
      success: true,
      message: 'Command created successfully',
      data: commandDoc
    });
  } catch (err) {
    next(err);
  }
};

// Update command
exports.updateCommand = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { command, profile_id, website_id, subject } = req.body;
    
    const commandDoc = await Command.findById(id);
    if (!commandDoc) {
      const error = new Error('Command not found');
      error.statusCode = 404;
      throw error;
    }

    // Verify profile exists if provided
    if (profile_id) {
      const profile = await Post.findById(profile_id);
      if (!profile) {
        const error = new Error('Profile not found');
        error.statusCode = 404;
        throw error;
      }
    }

    // Update fields
    if (command !== undefined) commandDoc.command = command.trim();
    if (profile_id !== undefined) commandDoc.profile_id = profile_id;
    if (website_id !== undefined) commandDoc.website_id = website_id;
    if (subject !== undefined) commandDoc.subject = subject.trim();

    await commandDoc.save();
    
    // Populate the updated command
    await commandDoc.populate('profile_id', 'profile_pic website_key user_id');

    res.json({
      success: true,
      message: 'Command updated successfully',
      data: commandDoc
    });
  } catch (err) {
    next(err);
  }
};

// Delete command
exports.deleteCommand = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const command = await Command.findByIdAndDelete(id);
    if (!command) {
      const error = new Error('Command not found');
      error.statusCode = 404;
      throw error;
    }

    res.json({
      success: true,
      message: 'Command deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};

// Get commands by profile
exports.getCommandsByProfile = async (req, res, next) => {
  try {
    const { profileId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const profile = await Post.findById(profileId);
    if (!profile) {
      const error = new Error('Profile not found');
      error.statusCode = 404;
      throw error;
    }

    const commands = await Command.find({ profile_id: profileId })
      .populate('profile_id', 'profile_pic website_key user_id')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Command.countDocuments({ profile_id: profileId });

    res.json({
      success: true,
      data: {
        profile,
        commands,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalCommands: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get commands by website
exports.getCommandsByWebsite = async (req, res, next) => {
  try {
    const { websiteId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const commands = await Command.find({ website_id: websiteId })
      .populate('profile_id', 'profile_pic website_key user_id')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Command.countDocuments({ website_id: websiteId });

    res.json({
      success: true,
      data: {
        websiteId,
        commands,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalCommands: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};
